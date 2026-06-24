// 1.  Calculate the difference between two numbers calculateDifference

function calculateDifference(a, b) {
    return a - b;
}

console.log("Difference:", calculateDifference(10, 5));

// 2.  Find if a number is odd isOdd

function isOdd(num) {
    return num % 2 !== 0;
}

console.log("is it odd:", isOdd(7));

//   Find the smallest number in the array. -( findMin )

let arr1 = [10, 5, 8, 2, 15];

function findMin(arr) {
    return Math.min(...arr1);
}

console.log("Minimum Number:", findMin(arr1));


// 4.returns a new array containing only the even numbers. -   filterEvenNumbers

let arr2 = [1, 2, 3, 4, 5, 6];

function filterEvenNumbers(arr) {
    return arr.filter(num => num % 2 === 0);
}

console.log("Even Numbers array:", filterEvenNumbers(arr2));

// 5. Array  sorted by descending order -  sortArrayDescending

let arr3 = [10, 5, 8, 2, 15];

function sortArrayDescending(arr) {
    return [...arr].sort((a, b) => b - a);
}

console.log("Descending Order:", sortArrayDescending(arr3));

// 6. Convert first letter of a string to lowercase lowercaseFirstLetter

function lowercaseFirstLetter(str) {
    return str.charAt(0).toLowerCase() + str.slice(1);
}

console.log("Lowercase:", lowercaseFirstLetter("Hello"));

// 7.  Find average of all numbers in an array -- findAverage

let arr4 = [10, 20, 30, 40];

function findAverage(arr) {
    let sum = arr.reduce((total, num) => total + num, 0);
    return sum / arr.length;
}

console.log("Average:", findAverage(arr4));


// 8.   Check if a year is a leap year isLeapYear

function isLeapYear(year) {
    return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}

console.log("Leap Year:", isLeapYear(2024));
At a Class 8 booth, you get `t` pairs of huge numbers as text. **For each pair, print the sum.** Some have a hundred thousand digits, far too many for any integer type, so add them as in school: **digit by digit, from the right, with a carry**.

A number can start with **zeros**, like `0099`. The sum must be printed **without leading zeros**: `0099 + 1` is `100`. If the sum is zero, print a single `0`.

Write the function `addStrings(a, b)`. It gets the two numbers as strings of digits and returns their sum as a string. The program around it reads the numbers and prints what your function returns.

A good way to build the answer: add each new digit at the **end** of a string, so the string holds the sum backwards, and **reverse it once** at the end. Adding each digit at the front instead copies the whole string each time, and that is far too slow for 10^5 digits.

Do not turn the strings into `long long` or `long`: a 64-bit integer holds only about 19 digits.

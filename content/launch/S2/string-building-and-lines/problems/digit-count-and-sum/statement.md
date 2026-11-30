At the school **Ganit Mela** (maths fair), one stall flashes a big number on a screen. The children shout two answers: **how many digits** the number has, and **the sum of its digits**. Volunteer Farhan needs a program to check them quickly.

You get `t` numbers. Each is a whole number from `0` to `10^18`. **For each number, print how many digits it has, then a space, then the sum of its digits.**

For example, `2026` has `4` digits and their sum is `2 + 0 + 2 + 6 = 10`, so the line is `4 10`. The number `0` is written with one digit, so its line is `1 0`.

Write the function `digitInfo(n)`. It gets the number and returns the answer line as a string. The program around it reads the numbers and prints what your function returns.

The easy way: turn the number into text with `to_string(n)` in C++ or `String.valueOf(n)` in Java. The length of the text is the digit count, and each character is one digit. The numbers do not fit in an `int`, so they are read as 64-bit numbers.

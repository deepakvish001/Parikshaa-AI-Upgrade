You get `t` coupons. Each coupon is a string of up to `18` digits, often with **zeros in front**: a coupon for 250 points can say `000250`. **For each coupon, print the number it stands for, then a space, then that number times 2.** Print the numbers without leading zeros. A coupon of only zeros, like `0000`, stands for `0`.

Write the function `cleanAndDouble(s)`. It gets the digit string and returns the answer line as a string, like `250 500`. The program around it reads the coupons and prints what your function returns.

The numbers can be much bigger than `2147483647`, so use **64-bit** numbers: `long long` with `stoll` in C++, `long` with `Long.parseLong` in Java.

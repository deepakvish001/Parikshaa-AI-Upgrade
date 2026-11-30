The sweet shop **Laddoo Point** gives loyalty coupons. Its old coupon machine prints the points as a block of digits, often with **zeros in front**: a coupon for 250 points can say `000250`. Big shops buy in bulk, so a coupon can have up to `18` digits.

In Diwali week every point counts **double**. Shop owner Meenakshi aunty wants the new billing screen to show, for each coupon, the points as a normal number and the double points.

You get `t` coupons. Each coupon is a string of digits. **For each coupon, print the number it stands for, then a space, then that number times 2.** Print the numbers without leading zeros. A coupon of only zeros, like `0000`, stands for `0`.

Write the function `cleanAndDouble(s)`. It gets the digit string and returns the answer line as a string, like `250 500`. The program around it reads the coupons and prints what your function returns.

The numbers can be much bigger than `2147483647`, so use **64-bit** numbers: `long long` with `stoll` in C++, `long` with `Long.parseLong` in Java.

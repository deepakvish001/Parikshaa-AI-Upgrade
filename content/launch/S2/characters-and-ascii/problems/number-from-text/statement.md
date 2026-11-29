At the Jaipur parcel office, the sorting machine prints every parcel number as a **code of digits**, always padded on the left with zeros. Parcel 7 is printed as `007`, or even as `0000007`.

The clerk, Mrs. Rathore, types the real number into her register, and she also needs the **next** number for the next parcel.

**For each code, print the number it stands for, without leading zeros, and that number plus 1.**

A code can have up to 18 digits, so the number can be as big as 999999999999999999. That is far past what a 32-bit `int` holds, so use a 64-bit type (`long long` in C++, `long` in Java).

Write the function `toNumber(s)`. It gets one code `s` and returns the number as a 64-bit integer. Build the number yourself from the digits with `c − '0'`; **do not call** a library function such as `stoll`, `Long.parseLong` or `int(s)`. The program around it reads the codes and prints each number and the number plus 1.

A code made only of zeros stands for 0.

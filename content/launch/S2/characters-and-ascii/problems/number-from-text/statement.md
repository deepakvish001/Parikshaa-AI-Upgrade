**For each of `t` codes, print the number it stands for, without leading zeros, and that number plus 1.**

A code is a string of digits, maybe padded with zeros on the left: parcel 7 is `007` or `0000007`. A code can have up to 18 digits, so the number can be as big as 999999999999999999. That is past a 32-bit `int`: use a 64-bit type (`long long` in C++, `long` in Java).

Write `toNumber(s)`, which returns the number of code `s` as a 64-bit integer. Build it yourself from the digits with `c − '0'`; **do not call** a library function such as `stoll`, `Long.parseLong` or `int(s)`. The surrounding program prints each number and the number plus 1.

A code made only of zeros stands for 0.

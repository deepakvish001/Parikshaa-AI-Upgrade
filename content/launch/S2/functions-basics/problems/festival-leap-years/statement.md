In the village of Sonpur, the big cattle fair is held only in **leap years**, the years when February has 29 days. Ramesh Kaka at the panchayat office gets many letters asking "Will the fair be held in this year?", and he wants a program to answer them.

A year `y` is a leap year by this rule:

- If `y` is divisible by 4, it is a leap year,
- **except** when `y` is divisible by 100: then it is not a leap year,
- **except** when `y` is divisible by 400: then it is a leap year after all.

So 2024 is a leap year, 1900 is not, and 2000 is.

You get `t` years. **For each year, print YES if it is a leap year and NO if it is not.**

Write a function `isLeap(y)` that returns true or false. The main part of the program prints YES or NO from what `isLeap` returns.

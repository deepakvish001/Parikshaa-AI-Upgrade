Ravi and his sister Anu run a tiffin service in Chennai. The orders of the day are numbered 1, 2, 3, and so on. Ravi delivers the odd-numbered orders (1st, 3rd, 5th, ...) and Anu delivers the even-numbered ones (2nd, 4th, 6th, ...).

For every order they write down the result in paise. A positive number is money earned. A negative number is a refund, when a tiffin came late.

**What is the total result of Anu's orders: the 2nd, the 4th, the 6th, and so on?**

Write the function `sumAtEvenPositions(a)`. It gets the array `a` of results, with order 1 in box 0, and returns the sum of the values at positions 2, 4, 6, .... The program around it reads the input and prints the number your function returns.

There is always at least 1 order. With only 1 order, Anu delivered nothing and the answer is 0. The total can be far bigger than a 32-bit `int` can hold.

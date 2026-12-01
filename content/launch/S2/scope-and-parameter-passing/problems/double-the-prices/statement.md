Sharma ji runs a small stationery shop near a school in Indore. He keeps a list with the price of every item in rupees. From Monday he will sell everything in **packs of two**, so **every price on the list doubles**.

You get the list of `n` prices. **Double every price and print the new list, in the same order.**

Write the function `doubleAll(a)`. It gets the array `a` of prices and returns nothing. It must **change the caller's array in place**: after the call, every box of the caller's array holds twice its old price. The program around it reads the input, calls `doubleAll(a)` once and prints `a` on one line with single spaces.

A price can be as big as 2000000000, so a doubled price can be as big as 4000000000. That does not fit in a 32-bit `int`. The starter already uses `long long` in C++ and C, and `long` in Java.

The list always has at least 1 item. Two items can have the same price; double both.

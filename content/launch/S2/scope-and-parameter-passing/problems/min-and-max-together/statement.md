Kavya keeps the accounts of the food stalls at the Pushkar fair. For every stall she has written down the profit of each day in rupees. On a bad day a stall loses money, so a profit can be **zero or negative**.

For every stall she wants two numbers: the **worst day** and the **best day**.

You get `t` stalls. **For each stall, print its smallest profit and its biggest profit.**

Write one function that gives back **both answers at once**:

- in C++, `void minMax(const vector<int>& a, int& lo, int& hi)` reads `a` and writes the answers into the caller's `lo` and `hi`;
- in Java, `static int[] minMax(int[] a)` returns a small array `{lo, hi}`;
- in Python, `min_max(a)` returns the pair `lo, hi`, and in JavaScript `minMax(a)` returns `[lo, hi]`; in C, `min_max` writes through the pointers `lo` and `hi`.

The function must not change `a`. Every stall has at least 1 day. If a stall has one day, or all its days are equal, both answers are the same number.

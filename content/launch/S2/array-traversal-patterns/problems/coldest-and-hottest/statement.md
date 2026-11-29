Ishita is testing a new temperature sensor in a college lab in Pune. The sensor does not send degrees. It sends raw readings: whole numbers from -1000000000 to 1000000000, where a bigger reading means hotter. During one test it sent `n` readings.

Her guide wants the range of the test: **what was the coldest (smallest) reading, and what was the hottest (largest) one?**

Write one function `coldestAndHottest` that finds **both** answers in **one walk** over the array:

- In C++, `coldestAndHottest(a, lo, hi)` gets `lo` and `hi` as reference parameters (`long long&`) and puts the answers in them.
- In Java and JavaScript, `coldestAndHottest(a)` returns a small array `{lo, hi}`.
- In Python, `coldest_and_hottest(a)` returns the pair `(lo, hi)`. In C, `coldest_and_hottest` writes them through two pointers.

The program around it prints `lo` and `hi` on one line, separated by a space. There is always at least 1 reading. If there is only 1, it is both the coldest and the hottest.

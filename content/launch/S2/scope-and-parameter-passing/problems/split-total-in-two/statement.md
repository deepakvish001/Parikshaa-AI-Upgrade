You get the profits of `n` shops in a row, and some are **negative**. Split the row at one point: the **first `k` shops** go to one brother and **all the rest** to the other. Each side needs **at least one shop**, so `1 ≤ k ≤ n − 1`. The brothers are Raghav (first part) and Sohan (the rest). The **difference** of a split is `|(sum of Raghav's profits) − (sum of Sohan's profits)|`.

**Find the `k` with the smallest difference, and print `k` and that difference.** If several `k` give the same smallest difference, print the **smallest** such `k`.

Write one function that gives back both answers:

- C++: `void bestSplit(const vector<long long>& a, int& bestK, long long& bestDiff)`;
- Java: `static long[] bestSplit(long[] a)` returns `{bestK, bestDiff}`;
- Python: `best_split(a)` returns the pair `best_k, best_diff`.

The program around it reads the input, calls the function once and prints the two answers. Sums can pass 2^31 − 1, so use 64-bit types. The lane can have up to 5·10^4 shops, so trying every `k` and adding up both parts again each time is too slow.

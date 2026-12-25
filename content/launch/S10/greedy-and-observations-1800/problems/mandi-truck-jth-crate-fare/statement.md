At dawn, `n` crates of potatoes wait in the mandi, with weights `w[i]`. They leave in trucks, and **every truck carries exactly `k` crates**. So there are `n / k` trucks, and `k` divides `n`.

A truck's fare is the weight of its **`j`-th lightest** crate (equal weights are counted one by one). The total fare is the sum over all trucks.

**You may split the crates among the trucks in any way. Find the smallest and the largest total fare possible.**

Write the function `fareRange(k, j, w)` (in Python and C: `fare_range`) that returns both.

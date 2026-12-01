Raju sells chai from a cart on the Inner Ring Road of Delhi. The ring has `n` stops, numbered `1` to `n` in the clockwise direction; after stop `n` comes stop `1` again.

From his old diary Raju knows what one evening at each stop gives him: at stop `i` he earns `a_i` rupees, after paying the parking fee of that stop. At some busy crossings the fee is bigger than the sales, so `a_i` can be **negative**.

Tonight he works a **stretch** of stops:

- he starts at any stop he likes and moves **clockwise**, one stop after the next, without skipping any;
- he works **at least 1** and **at most `k`** stops;
- he never works the same stop twice in one evening (that is why `k ≤ n`).

The stretch may pass from stop `n` to stop `1`. **Print the biggest total he can earn in one stretch.** If every stop loses money, he still works one stop, so the answer is negative.

Write a function `bestStretch(a, k)` (in Python and C: `best_stretch`) that returns this total.

There can be `10^5` stops, and a total can reach `10^{10}`: use 64-bit integers (`long long` in C++ and C, `long` in Java). Trying every start with every length is about `n · k` steps, which is too slow when both are large.

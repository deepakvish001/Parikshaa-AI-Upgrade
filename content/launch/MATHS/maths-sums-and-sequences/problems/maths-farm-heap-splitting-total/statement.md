At Verma's farm, a heap of mangoes is sorted by size like this:

- A heap with `1` mango is already done. It takes `0` minutes.
- A heap with `m` mangoes, `m ≥ 2`, is first weighed, which takes `m` minutes. Then it is split into two heaps of `floor(m/2)` and `ceil(m/2)` mangoes. Each new heap is handled the same way, one after another.

Here `floor(x)` is `x` rounded down and `ceil(x)` is `x` rounded up.

Call `E(m)` the total minutes for a heap of `m` mangoes. For example `E(3) = 3 + E(1) + E(2) = 5`.

Heaps of every size from `l` to `r` arrive. **Find `E(l) + E(l+1) + ... + E(r)`, modulo `1000000007`.** Answer `t` such questions.

Write the function `totalMinutes(l, r)` (in Python and C: `total_minutes`) that returns this value.

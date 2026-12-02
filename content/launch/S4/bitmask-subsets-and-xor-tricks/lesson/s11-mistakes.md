**1. The loop over submasks misses 0, or never ends.** `for (s = m; s > 0; s = (s - 1) & m)` skips the empty submask. That is right when you need non-empty groups and wrong when the empty one counts. The fix is not `s >= 0`: after 0 comes `(0 - 1) & m` = m, and the loop runs forever. Use the form with `if (s == 0) break;` at the end of the body.

**2. Thinking all submasks of all masks cost 4^n or 2^n.** It is 3^n. For n = 20 that is about 3.5 · 10^9, too slow, even though 2^20 is small. Do the count before you write the double loop.

**3. Trying all subsets when n is too big.** 2^n is fine for n ≤ 20 and borderline at 25. At n = 30 or 40 it is hopeless. Read the constraints: if n is 40, the problem wants meet in the middle. If n is 10^5, it wants a per-bit count, a map or a greedy.

**4. n bit loops inside the mask loop when 1 step would do.** Building subset sums with an inner loop over n bits is n · 2^n. Usually that is fine, but with q queries or a tight limit the lowest-bit rule `sum[m] = sum[m ^ low] + w[i]` is 20 times faster for n = 20.

**5. Mixing up which end is item 0.** Bit 0 is item 0, and it is the rightmost digit when you print the binary. When you print the items of a mask, loop i from 0 up. When you print the bits, go from n − 1 down.

**6. The wrong px index.** The XOR of positions l to r is `px[r] ^ px[l - 1]`, not `px[r] ^ px[l]`. And `px[0] = 0` must be there, or the stretches that start at position 1 are lost. In the map method that means `seen[0] = 1` before the loop.

**7. A shifted f(n) table.** The pattern is n, 1, n + 1, 0 for n mod 4 = 0, 1, 2, 3. A common slip is to start it at n mod 4 = 1. Check with small values: f(1) = 1, f(2) = 3, f(3) = 0, f(4) = 4. And the XOR of l to r is `f(r) ^ f(l - 1)`, not `f(r) ^ f(l)`.

**8. 32-bit counts in the contribution method.** `ones * zeros` with n = 10^5 can be 2.5 · 10^9, past the `int` limit. And `count << b` on an `int` overflows for b near 30. Keep counts and the total in `long long` or `long`, and shift a 64-bit value.

**9. Greedy that tests bit b alone.** The check must use `ans | (1 << b)`, the bits won so far plus the new one. Testing `1 << b` alone may keep a bit that no valid choice can have together with the higher bits, and the answer comes out too big. Also, go from the high bit down. Going up does not work: a low bit kept early can block a high bit later, and the high bit is worth more.

**10. Checking "equals" in the greedy.** The check asks whether some choice **contains** cand: `(v & cand) == cand`. Asking whether the result **equals** cand fails when the best result has extra lower bits.

**11. Precedence.** `(m >> i) & 1 == 1` reads as `(m >> i) & (1 == 1)` in C++. It happens to work there, since `1 == 1` is 1, but `(m >> i) & 1 == 0` is always 0. In Java it does not compile. Write `((m >> i) & 1) == 1`.

**12. A big table on the stack.** `long long sum[1 << 20];` inside `main` in C++ puts 8 MB on the stack and may crash. Use a `vector` or a global array.

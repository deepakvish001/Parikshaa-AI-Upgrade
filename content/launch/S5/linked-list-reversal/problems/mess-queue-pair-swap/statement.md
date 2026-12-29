A queue of `n` students is a linked list, and student `i` asks for `v[i]` rotis. Split it into pairs from the front (1st and 2nd, 3rd and 4th, …) and **swap the two students in every pair**. With odd `n` the last student stays. **For each queue, print the roti counts from the front after the swap.** For example, `2 6 4 1 3` becomes `6 2 1 4 3`.

Students are numbered `1` to `n`. Student `h` stands first, and `next[i]` is behind `i`, or `0` if `i` is last.

Write a function `swapPairs(nxt, n, head)` (in Python and C: `swap_pairs`) that swaps every pair **by changing the links**, not the roti counts, and returns the student now first. `nxt` has one spare slot, `nxt[n + 1]`, which you may use as a **dummy** node in front of the head. You may build real nodes instead, or use `v` and `nxt` as given, where `0` plays the role of `nullptr` / `null`.

> **Note:** Swapping two neighbours changes three arrows: into the pair, between the two, and out of the pair.

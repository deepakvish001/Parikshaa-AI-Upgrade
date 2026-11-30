**Task: a score board with your own Pair.** Read n (1 ≤ n ≤ 2 · 10^5), then n lines `name score`: a name of 1 to 10 lowercase letters and a score from 0 to 10^9. Print the lines sorted by score, high to low, and equal scores by name, A to Z. Keep repeated lines.

For ravi 72, asha 91, dev 91 and meera 85 the answer is asha 91, dev 91, meera 85, ravi 72: asha and dev tie on 91, so the names decide.

Store each line in **your own** generic `Pair<A, B>`, not in `std::pair`. The starter reads and prints, but does not sort.

The Java trap: `second` is an `Integer`, so `a.second == b.second` compares objects. It works for 91 (cached) and fails for 1000. Use `Integer.compare(b.second, a.second)`, and compare names only when it returns 0.

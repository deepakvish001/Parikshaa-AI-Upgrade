**Task: a score board with your own Pair.** Read n (1 ≤ n ≤ 2 · 10^5), then n lines `name score`: a name of 1 to 10 lowercase letters and a score from 0 to 10^9. Print the lines sorted by score, high to low, and equal scores by name, A to Z. Keep repeated lines.

For ravi 72, asha 91, dev 91 and meera 85 the answer is asha 91, dev 91, meera 85, ravi 72: asha and dev tie on 91, so the names decide.

Store each line in **your own** generic `Pair<A, B>`, as `Pair<string, int>` (C++) or `Pair<String, Integer>` (Java), not in `std::pair` or a ready class. The starter reads and prints, but does not sort.

The trap is in Java. `second` is an `Integer`, so a tie test written as `a.second == b.second` compares objects. It works for 91, which is cached, and fails for 1000. Compare with `Integer.compare(b.second, a.second)`, and fall back to the names only when it returns 0.

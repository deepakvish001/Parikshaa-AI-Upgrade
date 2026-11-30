**Task: longest words first.** Read n words (1 ≤ n ≤ 2 · 10^5, each 1 to 20 small letters). Print them sorted so that a longer word comes first, and words of the same length are in dictionary order. A word that appears 2 times is printed 2 times.

For pen, notebook, ink, eraser, map, ruler the output is notebook, eraser, ruler, ink, map, pen.

The 2 keys go opposite ways: length down, word up. In C++ write 1 lambda with 2 steps. In Java use a chain, `Comparator.comparingInt(String::length).reversed().thenComparing(...)`, or 1 lambda with `Integer.compare` on the lengths. The starter reads the words and prints them in input order; only the sort is missing.

The traps: do not put `.reversed()` at the end of the chain, or the dictionary order flips too. In C++ compare the sizes with `>` and the words with `<`, never `>=` or `<=`. Print with 1 `StringBuilder` (Java) or 1 string (C++), since n can be 2 · 10^5.

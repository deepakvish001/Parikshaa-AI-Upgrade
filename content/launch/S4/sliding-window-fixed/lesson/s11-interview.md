Fixed windows show up as "the maximum sum of k days", "the average of every k values", "distinct values in every window of size k", "find all anagrams of a word in a text" and "does the text contain a permutation of the word". An interviewer often asks for the O(nk) idea first, then says: "Can you do better?"

A good answer follows a path:

1. Say the brute force and its cost: (n - k + 1) · k.
2. Point out the overlap: 2 windows next to each other share k - 1 values.
3. Name the update: 1 value in, 1 value out, O(1) each.
4. Say what you keep: a sum, or a count table plus a `kinds` or `bad` number.
5. Give the cost: O(n) time, O(1) space for a sum, O(alphabet) for a table.
6. End with edge cases: k = 1, k = n, k > n if allowed, negative values, overflow.

In contests (ratings about 1000 to 1300), the window is often 1 step inside a bigger idea. "Make some k days in a row all good with the fewest changes" is a window count of bad days. A circular array is handled by walking past the end with `i % n`.

> **Note:** If the window size is not fixed ("the shortest part with sum at least S"), it is a variable window: the next chapter.

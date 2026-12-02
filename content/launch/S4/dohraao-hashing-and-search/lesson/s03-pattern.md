The statement never says "use a hash map". It gives clues. Learn to read them.

| Clue in the statement | Tool | Why it fits |
|---|---|---|
| "How many times does x appear?", "exactly equal", "same values with the same counts" | hash map of counts (or an `int` array when values are small) | each lookup is O(1) |
| "A pair with sum X", "has the partner come before?" | hash map or set of the values seen so far | look up `X - a` as you walk |
| "A stretch with sum (or count) exactly T", values may be negative | prefix sum + hash map | `pre[r + 1] - pre[l] = T` means look up `pre[r + 1] - T` |
| "Same letters in another order", group words | a signature: sorted word or 26 counts | anagrams share 1 key |
| "Between a and b", "at most x", "the k-th smallest", many questions | sort once, then binary search | a range is 2 boundaries |
| "Neighbours after ordering", closest pair, gaps, remove k values | sort, then 1 scan | after sorting, the best partner is next door |
| "As many as possible", "fewest", a choice that looks locally best | sort, then greedy; prove it with an exchange | a swap never makes it worse |
| "The smallest x that works", "the largest x that still works" | binary search on the answer | if x works, x + 1 works too |
| Values from 1 to 10^5 or a few letters | counting sort or a count array | no hashing, no comparisons |

When 2 rows seem to fit, ask 3 questions:

1. **Is it an exact match or a range?** Exact: a hash map. Range or order ("at most", "between", "k-th"): sort and binary search. A hash map knows nothing about order.
2. **Is the answer a number I could guess and check?** If a check `ok(x)` is easy and monotone, binary search on x.
3. **How many questions?** 1 question: a plain scan may be enough. 10^5 questions: pay once (a map or a sort), then answer each fast.

**Worked example 1: the Charbagh platform.** A platform in Lucknow logs the arrival minute of each train: 12 numbers, unsorted, with repeats. There are 2 kinds of questions. "How many trains came at exactly minute x?" and "how many came from minute a to minute b?"

The clues split the tools. "Exactly x" is an exact match: count with a hash map, and each answer is 1 lookup. "From a to b" is a range: a hash map cannot help, because 540 and 541 sit in unrelated buckets. Sort once, then the answer is `firstAtLeast(b + 1) - firstAtLeast(a)`, 2 binary searches with the template. The brute force scans all n times for each question: O(n · q), about 10^10 steps for n = q = 10^5. The fast version is O(n log n + q log n).

The program checks every answer against that brute force. Note `cnt.find(x)` in C++: `cnt[x]` would insert an empty entry for a missing minute, and the map would grow with every miss.

> **Note:** `firstAtLeast(b + 1)` works because the times are integers. For "at most b" on real numbers, search for the first value greater than b instead.

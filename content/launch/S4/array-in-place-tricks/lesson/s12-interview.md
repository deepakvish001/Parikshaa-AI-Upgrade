These tricks show up as "find the missing number", "find all duplicates", "the first missing positive", "sort 0s, 1s and 2s", "the majority element" and "find the duplicate without changing the array". The real test is often the follow-up: "now do it in O(1) extra space".

A good answer follows a path:

1. Give the hash-set or counting answer first, with its cost.
2. Notice the hook: values 1 to n, only 3 kinds of values, or a promised majority.
3. Name the trick, and say why it is safe.
4. Give the cost: O(n) time and O(1) extra space.
5. Say what you gave up: the input is changed, or a verify pass is needed.
6. End with edge cases: n = 1, all values equal, the missing value is n, and no majority.

In contests (ratings about 1100 to 1600), memory is rarely the limit, so these ideas appear as 1 step of a bigger problem. "Is this a permutation of 1 to n?" is a cyclic-sort check. A "more than half" test on a segment uses the vote. A 3-way split around a pivot is the three-colour partition.

> **Note:** "You may not change the input" is the cue for Floyd's walk or a read-only vote.

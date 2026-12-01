These patterns sit behind many favourite questions: "two sum", "count pairs with a given sum or difference", "majority element", "first unique character", "group anagrams", "count pairs divisible by k" and "isomorphic strings". In contests rated about 1000 to 1400, they come inside bigger problems, often with a twist in the key.

A good answer follows a path:

1. Say the brute force first: every pair, O(n²). For n = 10^5 that is about 5·10^9 checks.
2. Ask what you must remember about the items already seen: a count, the first index or a list.
3. Name the key: the value, `T - x`, a remainder, a sorted word or a `(min, max)` pair.
4. Say the order: look first, then add, and why that counts each pair once.
5. Give the cost: O(n) average time and O(n) memory; O(n·L log L) with sorted-word keys.
6. Test out loud: T = 2x, all values equal, negative values, n = 1 and the largest answer.

> **Note:** A common follow-up is "what if memory is tight?" Sort the array and use 2 pointers: O(1) extra memory and O(n log n) time, but the original positions are lost unless you sort (value, index) pairs.

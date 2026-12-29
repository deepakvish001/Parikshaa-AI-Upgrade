An array `a[1], a[2], …, a[n + 1]` holds `n + 1` roll numbers, each from `1` to `n`. **Exactly one roll number** appears two or more times; it can appear many times, and some other numbers may be missing. **For each array, print the repeated number.**

Write the function `findRepeat(a, n)` (in Python and C: `find_repeat`) that returns it.

- Do not change or re-order the array, and use only `O(1)` extra memory. The judge cannot check these two rules, so they are on your honour; the editorial shows why they matter.

Idea: read slip `i` as an **arrow** from slip `i` to slip `a[i]`, like `nxt` in a linked list. Following arrows gives a chain that must end in a loop. Two slips with the same number point to the **same** slip. No slip points to slip `n + 1`.

**Find the largest number of letters that can be sorted in a tree of `n` post offices.**

- Office `1` is the head office. Every other office `i` reports to a parent office with a smaller number.
- Office `i` has `a_i` unsorted letters of its own and can sort at most `c_i` letters in total.
- A letter of office `i` may be sorted at office `i`, or be carried up towards the head office and sorted there. It may climb **at most `k_i` steps**.
- Different letters of one office may be sorted at different places.
- A letter that is not sorted anywhere stays unsorted.

Write the function `mostSorted(n, parent, a, c, k)` (in Python and C: `most_sorted`) that returns this number.

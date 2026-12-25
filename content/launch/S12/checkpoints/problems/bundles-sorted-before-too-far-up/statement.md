A district has `n` post offices arranged as a tree. Office `1` is the head office, and every other office `i` reports to a parent office with a smaller number.

Office `i` has `a_i` unsorted letters of its own and can sort at most `c_i` letters in total. A letter of office `i` may be sorted at office `i`, or be carried up towards the head office and sorted there, but it may climb **at most `k_i` steps**. Different letters of one office may be sorted at different places. A letter that is not sorted anywhere stays unsorted.

**Find the largest number of letters that can be sorted.**

Write the function `mostSorted(n, parent, a, c, k)` (in Python and C: `most_sorted`) that returns this number.

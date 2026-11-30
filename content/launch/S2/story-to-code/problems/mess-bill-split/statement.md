A group of friends in a Bhopal hostel eat together at the mess, and at the end of the term the mess sends one bill of `T` rupees for the whole group. There are `n` friends, and they always line up by roll number.

They share the bill like this:

- Every friend pays the same **base share**: `T / n` rupees, rounded down.
- The rupees that are left over, `T % n` of them, go **one each** to the first friends in roll number order. So the first `T % n` friends pay **1 rupee more** than the rest.

**How many friends pay how much?**

Print the answer in this exact format. Let `r = T % n`:

- If `r` is more than 0, print two lines: first `r friends pay X`, then `m friends pay Y`, where `X = T / n + 1`, `Y = T / n` and `m = n - r`.
- If `r` is 0, the bill splits exactly. Print **only one line**: `n friends pay Y`. Never print a line that starts with `0 friends`.

The words are always `friends pay`, even when the count is 1.

Write the function `splitBill(T, n)`. It returns the answer lines as an array of strings, and the program around it prints them. The bill can be as big as `10^12`, so read it into a 64-bit type.

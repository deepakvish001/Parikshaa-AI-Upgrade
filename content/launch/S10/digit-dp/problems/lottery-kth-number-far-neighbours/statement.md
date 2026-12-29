Find the k-th positive number whose neighbouring digits differ by at least `d`.

- A number (no leading zero) is printed only if every two **neighbouring digits** differ by **at least** `d`. Others are skipped.
- Every one-digit number `1` to `9` is printed. Numbers are printed in increasing order.

You get `q` questions, each with a position `k`. **For each `k`, find the k-th printed number** (`k = 1` is the smallest).

The answer can be longer than 19 digits, so return it as a string.

Write the function `kthTickets(d, ks)` (in Python and C: `kth_tickets`) that returns the answers in the order of the questions.

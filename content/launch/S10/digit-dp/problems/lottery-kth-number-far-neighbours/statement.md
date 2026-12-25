A lottery press prints ticket numbers in increasing order. A positive whole number (no leading zero) is printed only if every two **neighbouring digits** differ by **at least** `d`. All other numbers are skipped. Every one-digit number `1` to `9` is printed.

The shop asks `q` questions. Each question gives a position `k`.

**For each `k`, find the k-th number that the press prints** (`k = 1` is the smallest).

The answer can be longer than 19 digits, so return it as a string.

Write the function `kthTickets(d, ks)` (in Python and C: `kth_tickets`) that returns the answers in the order of the questions.

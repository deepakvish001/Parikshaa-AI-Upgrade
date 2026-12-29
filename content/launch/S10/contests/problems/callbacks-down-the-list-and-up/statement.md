For every customer, find the number of the call that closes their complaint.

- `n` customers are listed from `1` to `n`. Customer `i` needs exactly `a[i]` calls before the complaint is closed.
- Calls are made in **rounds**. Round 1 goes down the list, from `1` to `n`, calling every customer once. Round 2 goes up, from `n` to `1`. Round 3 goes down again, and so on, changing direction after every round.
- A closed customer is skipped from then on. The calling stops when all complaints are closed.

The calls are numbered `1, 2, 3, ...` in the order they are made.

Write the function `closingCall(a)` (in Python and C: `closing_call`) that returns, for customers `1` to `n`, the number of the closing call.

Sameer has `n` customers to call back, written on a list from `1` to `n`. Customer `i` needs exactly `a[i]` calls before the complaint is closed.

Sameer works in **rounds**. In round 1 he goes down the list, from customer `1` to customer `n`, and calls every customer once. In round 2 he goes up, from `n` to `1`. In round 3 he goes down again, and so on, changing direction after every round. A customer whose complaint is closed is skipped from then on. He stops when all complaints are closed.

His calls are numbered `1, 2, 3, ...` in the order he makes them. **For every customer, find the number of the call that closes the complaint.**

Write the function `closingCall(a)` (in Python and C: `closing_call`) that returns these numbers for customers `1` to `n`.

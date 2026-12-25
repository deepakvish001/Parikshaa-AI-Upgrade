A long flyover in Kochi has `n` sections. Repair teams put barriers on it and take them away again. At minute `0` there is no barrier anywhere.

`q` events happen. Each has its minute `t`, and the minutes never go down from one event to the next.

- `1 t l r`: a team puts one new barrier on every section from `l` to `r`.
- `2 t k`: the team of event number `k` takes its barriers away, one from each section where it put them. Event `k` is an earlier event of type 1, and each team leaves at most once.
- `3 t l r`: a question, see below.

Several teams may have barriers on the same section at the same time. With no barrier, a section is open. With two or more, it is closed. **With exactly one barrier, it is slow.**

For a question, take each section from `l` to `r` and count how long it has been slow from minute `0` to minute `t`. **Print the sum of these times.** A state that starts at minute `a` and ends at minute `b` lasts `b − a` minutes.

Write the function `slowMinutes(n, events)` (in Python and C: `slow_minutes`) that returns the answers in order.

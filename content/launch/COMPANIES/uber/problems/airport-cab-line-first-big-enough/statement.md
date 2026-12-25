At the airport pickup bay, cabs wait in one line. At the start there are `n` cabs, numbered `1` to `n` from front to back, and cab `i` has `seats[i]` seats. Then `q` events happen one by one.

- `J s`: a new cab with `s` seats joins at the **back**. It gets the next unused number (`n+1`, then `n+2`, and so on).
- `L c`: cab number `c` goes home. If cab `c` is not in the line, nothing happens.
- `R g`: a group of `g` people arrives. They take the cab **closest to the front** that has at least `g` seats. That cab makes the trip and then joins the **back** of the line again, with the same number and seats. If no cab is big enough, the group walks away and the line does not change.

**For every `R` event, report the number of the cab taken and how many cabs stood in front of it at that moment.** If no cab fits, report `-1`.

Write the function `dispatch(seats, events)` that returns these reports in order.

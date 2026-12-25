A tea company has a head stall and `n` small stalls. Every stall has a `name`, `cups` sold and `money`. Only the head stall object has the methods `sell(cups, price)`, `refund(amount)` and `board()`. The small stalls are **sealed**: no new property can be added to them.

**Write two functions.**

1. `borrow(owner, method, stall, args)`: run the method of `owner` named by the string `method` **for `stall`**, with the items of the array `args` as its arguments. Return what it returns. `stall` may be the head stall itself.
2. `slipText(slip)`: an order slip is not an array. It has `length` and the ingredients under keys `0`, `1`, ... Return the first `length` ingredients joined with `+`. Keys from `length` onwards are old scribbles and do not count. An empty slip gives an empty string.

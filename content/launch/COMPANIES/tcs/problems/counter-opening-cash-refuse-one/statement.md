Farida runs the pay counter of a factory. Today `n` requests reach her in a fixed order. A positive number means someone puts that much cash in. A negative number means someone takes that much out. A zero changes nothing.

Before the first request she puts some opening cash in the drawer. The cash in the drawer must **never go below 0** after any request.

She has one power: she may **refuse at most one withdrawal** (one negative request). A refused request changes nothing. She picks it knowing the whole list, and she cannot refuse a deposit or change the order.

**Find the smallest opening cash that is enough.**

Write the function `openingCash(a)` (in Python and C: `opening_cash`) that returns this amount.

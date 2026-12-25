The mess charges `4` rupees for every roti and `10` rupees once for the dal.

**Write the macro `BILL(r)`**, the price of a meal with `r` rotis: `r` times `4`, plus `10`.

The program around it is written for you. It reads `a`, `b` and `k` and puts `BILL` inside bigger expressions: `BILL(a)`, `BILL(a + b)`, `1000 - BILL(a)`, `BILL(b) * k` and `BILL(a > b ? a : b)`. Every one of them must give the value you get by first working out `r`, then the bill, then the rest.

The program also uses `BILL(0)` to start a global variable, so `BILL` has to be a macro: a function call is not allowed there.

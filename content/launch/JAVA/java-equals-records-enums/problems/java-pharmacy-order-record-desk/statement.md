Write `enum Dept { ICU, WARD, OPD }`, the record `Order(int patient, Dept dept, int[] doses)` and the class `Pharmacy`, which queues medicine orders.

An order is **bad** if `patient < 1`, there are no doses, a dose is outside `1..500`, or the total of doses is above the department's limit: `ICU` 1000, `WARD` 600, `OPD` 300. The record throws `IllegalArgumentException` for a bad order. Nobody outside may change an order after it is made, neither through the array passed in nor through `doses()`.

- `String submit(int patient, Dept dept, int[] doses)`: `BAD` for a bad order; `DUP` if an order with the same patient, department and same doses in the same sequence is waiting now; otherwise it joins the queue and returns `OK`.
- `Order peek()`: the next order, or `null`. All `ICU` orders go before all `WARD`, and those before all `OPD`; inside a department, first come, first served.
- `Order serve()`: like `peek`, but the order leaves the queue and may then be submitted again.

`main` is written and reuses and overwrites the arrays it passes in and gets back.

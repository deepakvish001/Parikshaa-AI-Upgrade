A hospital pharmacy takes medicine orders. An order has a patient number, a department and a list of doses.

**Write the enum `Dept { ICU, WARD, OPD }`, the record `Order(int patient, Dept dept, int[] doses)` and the class `Pharmacy`.**

An order is **bad** if `patient < 1`, or there are no doses, or a dose is outside `1..500`, or the total of the doses is above the department's limit: `ICU` 1000, `WARD` 600, `OPD` 300. The record refuses a bad order by throwing `IllegalArgumentException`. Nobody outside may change an order after it is made, neither through the array they passed in nor through `doses()`.

`Pharmacy` has:

- `String submit(int patient, Dept dept, int[] doses)`: returns `BAD` for a bad order; `DUP` if an order with the same patient, department and the same doses in the same sequence is waiting now; otherwise the order joins the queue and it returns `OK`.
- `Order peek()`: the order to be served next, or `null`. All `ICU` orders go before all `WARD` orders, and those before all `OPD` orders. Inside a department, first come, first served.
- `Order serve()`: like `peek`, but the order leaves the queue. The same order may then be submitted again.

`main` is written for you. It reuses and overwrites the arrays it passes in and gets back.

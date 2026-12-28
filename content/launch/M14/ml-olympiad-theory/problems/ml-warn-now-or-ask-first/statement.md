A weather office must choose one of `A` actions (warn the port, close the schools, do nothing). Tomorrow's weather is one of `S` states. `prior[s]` is the chance of state `s`, and `cost[a, s]` is what action `a` costs in rupees when the state is `s`.

Before it acts, the office may pay for tests, such as a balloon or a call to a ship. Test `q` costs `price[q]` rupees and gives one of several readings: `table[q][s, o]` is the chance of reading `o` when the state is `s`. Each test can be paid for at most once. When the state is known, the readings of different tests do not depend on each other.

The bill is the prices of the tests paid for plus the cost of the action. The office wants the smallest **expected** bill, under three rules:

- `now`: no test may be used.
- `listed`: the office first writes a list of tests (perhaps empty), pays for all of them, reads them all and then acts.
- `stepwise`: the office may stop and act at any moment, or pay for one more test, and it may choose the next test after seeing the readings so far.

**Write `plan_costs(prior, cost, price, table)`.** `prior` has length `S`, `cost` is `(A, S)`, `price` has length `m`, and `table` is a list of `m` arrays, the `q`-th of shape `(S, O_q)`. All are floats. Return `now, listed, stepwise`. There may be no test at all (`m = 0`), and some chances may be 0. Do not change the inputs.

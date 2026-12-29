An office picks an action under uncertainty and may pay for tests first. Find the smallest expected bill under three testing rules.

**Write `plan_costs(prior, cost, price, table)`.** `prior` length `S`: `prior[s]` is the chance of state `s`. `cost` `(A, S)`: `cost[a, s]` is rupees for action `a` in state `s`. `price` length `m`: test `q` costs `price[q]`. `table` is a list of `m` arrays, the `q`-th `(S, O_q)`: `table[q][s, o]` is the chance that test `q` reads `o` in state `s`. All floats.

Each test can be bought at most once; given the state, readings of different tests are independent. Bill = prices paid + cost of the action.

- `now`: no test.
- `listed`: first write a list of tests (maybe empty), pay for all, read all, then act.
- `stepwise`: stop and act at any moment, or pay for one more test, chosen after seeing the readings so far.

**Return `now, listed, stepwise`**, the smallest expected bills. There may be no test (`m = 0`) and some chances may be 0. Do not change the inputs.

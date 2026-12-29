Repair a time-aware target encoding of a borrower's **trade**: the share of missed loans in that trade, **as it was known when the loan was given**.

All loans of a day are given in the morning. Whether they were missed is written only after that day is over. So for a loan of trade $k$ given on day $d$, let $C$ be the number of loans of trade $k$ already in the register that morning and $S$ how many of them were missed:

$$\text{code} = \frac{S + a \cdot p}{C + a}$$

$p$ is the usual share of missed loans (`prior`) and $a$ how many loans that belief is worth. **New loans** come after the last day, so they may use every loan.

The program runs without an error, but a model trained on its codes looks almost perfect on old loans and is poor on new ones, worst for rare trades.

**Find the mistake in `trade_codes(trade, day, y, prior, a, new_trade)` and repair it.** `trade`, `day` and `y` are 1-D whole-number arrays of the same length, in no special order; `y` is 1 for a missed loan, 0 for paid. `new_trade` holds the trades of new loans, some perhaps never seen. **Return two float arrays:** the codes of the old loans in the given order, and the codes of the new loans. Do not change the inputs.

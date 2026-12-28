A loan desk knows the **trade** of each borrower: tailor, tea stall, and so on, written as a whole number. A tree cannot use such a name well, so the desk turns it into a number: the share of missed loans in that trade, **as the desk knew it when the loan was given**.

All loans of a day are given in the morning. Whether they were missed is written in the register only after that day is over. So for a loan of trade $k$ given on day $d$, let $C$ be the number of loans of trade $k$ already in the register that morning and $S$ how many of them were missed. The code of the loan is

$$\text{code} = \frac{S + a \cdot p}{C + a}$$

Here $p$ is the usual share of missed loans (`prior`) and $a$ says how many loans that belief is worth. **New loans** are given after the last day of the register, so they may use every loan in it.

The program in the starter was written for this and runs without an error. But a model trained on its codes looks almost perfect on the old loans and is poor on the new ones. The trouble is worst for rare trades.

**Find the mistake in `trade_codes(trade, day, y, prior, a, new_trade)` and repair it.** `trade`, `day` and `y` are 1-D whole-number arrays of the same length, in no special order; `y` is 1 for a missed loan and 0 for a paid one. `new_trade` holds the trades of the new loans, some perhaps never seen. Return two float arrays: the codes of the old loans, in the order given, and the codes of the new loans. Do not change the inputs.

For each class size, find the chance that at least two children share a birth day when days are not equally likely.

A child is born on day $j$ of `d` with chance

$$p_j = \frac{\text{births}_j}{\text{births}_1 + \dots + \text{births}_d}$$

`s` children's days are independent with these chances.

**Write `shared_day(births, sizes)`.** `births` is a 1-D whole number array of length `d` (some may be 0, not all). `sizes` is a 1-D whole number array of class sizes, in any order, maybe repeated.

**Return a float array as long as `sizes`:** for each `s`, the chance of a shared day.

- One child: chance 0.
- `s` larger than the number of days with births: chance 1.

It is also used with shorter slots and bigger groups: with 40,000 slots and 3,000 children it must still be fast. Do not change the inputs. The surrounding program reads the cases and prints the results.

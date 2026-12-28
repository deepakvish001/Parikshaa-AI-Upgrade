A district hospital has counted its births on each of `d` days. The days are not alike: after the monsoon some of them are much busier. A child of the district is born on day $j$ with chance

$$p_j = \frac{\text{births}_j}{\text{births}_1 + \dots + \text{births}_d}$$

Now `s` children of the district sit in one class. Their birth days are independent of each other, each with the chances above. What is the chance that **at least two** of them share a day?

**Write `shared_day(births, sizes)`.** `births` is a 1-D whole number array of length `d`; some entries may be 0, but not all. `sizes` is a 1-D whole number array of class sizes, in any order, perhaps with repeats. Return a float array as long as `sizes`: for each size `s`, the chance that a class of `s` children has a shared day.

A class of one child has chance 0. If `s` is larger than the number of days that have any births, the chance is 1. The hospital also uses the same function with much shorter slots than a day and for groups much larger than a class: with 40,000 slots and 3,000 children it must still be fast. Do not change the inputs.

The program around your function reads the cases and prints the results.

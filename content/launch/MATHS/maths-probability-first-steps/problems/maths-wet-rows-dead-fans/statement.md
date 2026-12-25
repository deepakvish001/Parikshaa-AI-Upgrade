An exam hall has `R` rows and `C` columns of benches, one bench at every crossing of a row and a column. It rained at night. The roof leaked, and some **whole rows** of benches are wet. Some **whole columns** have a dead fan.

Meera is given one bench at random: every bench has the same chance. A bench is **good** if it is **not** wet **and** its fan is **not** dead.

**Find the probability that Meera gets a good bench.** Give it as a fraction `p q` in lowest terms (good benches divided by all benches, then cancel common divisors).

The peon noted the bad rows and columns as he saw them, so **the same number may be written many times**.

Write the function `goodBench(R, C, wet, dead)` (in Python and C: `good_bench`) that returns `p` and `q`.

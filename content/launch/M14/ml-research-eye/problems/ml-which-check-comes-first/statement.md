A model did well in the lab and fails in use. The team has a list of possible causes and a list of checks. What a check would show under each cause is known. Which checks should be run, and in what order, to know the right fix for the least money?

### What is known

- Exactly one of `H` **causes** is true. Cause `h` has a weight; its probability is its weight divided by the sum of all weights.
- Each cause has a **fix**, given by a number. Several causes may share one fix.
- There are `E` **checks**. Check `e` has a price and, for each cause, the outcome it shows if that cause is true. There is no chance in an outcome.
- A check may need a **kit** (a rented machine, a labelled data set). A kit has its own price, paid only once: just before the first check that needs it. Later checks with the same kit pay only their own price.

### When the search is over

After some checks, a cause is **still possible** if it agrees with all outcomes seen. The search is over when one of these holds:

1. all causes still possible have the same fix, or
2. no check in the whole list has two different outcomes among the causes still possible, so nothing more can be learned.

If the search is over at the start, the cost is 0. A search that is not over must go on.

### Two ways to plan

A **fixed plan** names a set of checks in advance and runs all of them. It is good if the search is over after them, whichever cause is true. Its cost is the prices of its checks plus the prices of all kits they need.

An **adaptive plan** chooses each next check after seeing the outcomes so far, and stops as soon as the search is over. Its cost depends on the true cause, so it is judged by its **expected** cost.

**Write three functions,** the first used by the other two. `fix`, `price`, `kit` and `kit_price` are lists; `kit[e]` is 0 for a check that needs none, otherwise the number of its kit counted from 1; `shows[e][h]` is the outcome of check `e` under cause `h`.

- `is_over(causes, fix, shows)` tells whether the search is over when exactly the causes in the list `causes` (counted from 0) are still possible.
- `fixed_plan(fix, price, kit, kit_price, shows)` returns the smallest cost of a good fixed plan.
- `adaptive_plan(weight, fix, price, kit, kit_price, shows)` returns the smallest expected cost of an adaptive plan as a fraction in lowest terms: a pair of whole numbers, top and bottom.

The program around your functions reads the cases and prints the results.

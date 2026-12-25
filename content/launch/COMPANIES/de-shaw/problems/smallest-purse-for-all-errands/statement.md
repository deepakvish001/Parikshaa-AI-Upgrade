During the Diwali fair, Meena has `n` errands to finish. She can do them in **any order**, one at a time, and must do each exactly once.

Errand `i` has two numbers. She can start it only if she has **at least** `need[i]` rupees in her purse. When she finishes it, her money changes by `change[i]`. A positive `change` means she earns money. A negative one means she spends money. Her money never goes below zero, because `need[i] + change[i] ≥ 0`.

**Find the smallest amount she must carry at the start so that she can finish all errands.**

Write the function `smallestPurse(need, change)` (in Python and C: `smallest_purse`) that returns this amount.

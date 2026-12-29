Meena has `n` errands. **Find the smallest amount she must have at the start so that she can finish all of them.**

- She can do them in **any order**, one at a time, each exactly once.
- She can start errand `i` only if she has **at least** `need[i]` rupees in her purse.
- When she finishes it, her money changes by `change[i]`. A positive `change` means she earns; a negative one means she spends.
- Her money never goes below zero, because `need[i] + change[i] ≥ 0`.

Write the function `smallestPurse(need, change)` (in Python and C: `smallest_purse`) that returns this amount.

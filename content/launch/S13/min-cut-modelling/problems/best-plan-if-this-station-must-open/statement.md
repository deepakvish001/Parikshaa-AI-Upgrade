**For every station `i` from `1` to `n`, find the largest value of a plan in which station `i` opens.** If station `i` opens it brings `value[i]` lakh rupees, negative if it loses money.

There are `m` conditions. `u w` means station `u` can open only if station `w` opens too. Conditions chain, and two stations may need each other.

A **plan** is a set of stations that breaks no condition; its value is the sum of its values. The empty set is a plan with value `0`.

Each `i` is a separate question: only `i` is forced, all others may be opened or left out. Such a plan always exists, and the answer may be negative.

Write `forcedPlans(n, value, needs)` (in Python and C: `forced_plans`) that returns the `n` answers.

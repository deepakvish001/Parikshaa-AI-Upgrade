The metro board has a list of `n` possible stations. If station `i` opens, it brings `value[i]` lakh rupees over the years. The value is negative when the station loses money.

There are `m` conditions. A condition `u w` means: station `u` can open only if station `w` opens too. Conditions chain: if `w` needs a third station, that one must open as well. Two stations may also need each other.

A **plan** is a set of stations that breaks no condition. The value of a plan is the sum of the values of its stations. The empty set is a plan too, with value `0`.

Every member of the board has a favourite station and asks the same question. **For every station `i` from `1` to `n`, find the largest value of a plan in which station `i` opens.** Each station is a separate question: only station `i` is forced, and all other stations may be opened or left out.

Such a plan always exists, because opening all the stations breaks no condition. The answer may be negative.

Write the function `forcedPlans(n, value, needs)` (in Python and C: `forced_plans`) that returns the `n` answers.

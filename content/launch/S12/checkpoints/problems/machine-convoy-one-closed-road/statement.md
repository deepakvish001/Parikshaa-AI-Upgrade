After polling, an officer must take the voting machines from town `1` to the strongroom in town `n`. There are `m` two-way roads, each with a travel time.

The officer knows the whole map. **At most one road** may be closed today, but nobody knows which. He sees that a road is closed only when he reaches one of its two end towns. Then he can change his route in any way, using all other roads.

He wants a plan that keeps the **worst possible** total time as small as possible.

**Find the smallest time within which he can surely reach town `n`, wherever the closed road is. Print -1 if no plan can guarantee arrival.**

Write the function `worstCaseTime(n, roads)` (in Python and C: `worst_case_time`) that returns this time.

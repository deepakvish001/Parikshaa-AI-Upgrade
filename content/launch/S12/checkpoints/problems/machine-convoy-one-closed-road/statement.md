**Find the smallest time within which an officer can surely get from town `1` to town `n`, wherever the closed road is. Print -1 if no plan can guarantee arrival.**

- There are `m` two-way roads, each with a travel time. The officer knows the whole map.
- **At most one road** may be closed today, but nobody knows which.
- The officer sees that a road is closed only on reaching one of its two end towns. Then the route can be changed in any way, using all other roads.
- The plan must keep the **worst possible** total time as small as possible.

Write the function `worstCaseTime(n, roads)` (in Python and C: `worst_case_time`) that returns this time.

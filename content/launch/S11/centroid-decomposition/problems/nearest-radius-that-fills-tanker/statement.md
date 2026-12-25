`n` farm wells are joined by `n - 1` pipes, so there is exactly one route between any two wells. The **distance** between two wells is the number of pipes on that route. Well `i` can give `a[i]` litres.

A water tanker comes to well `s` and needs `need` litres. With reach `r` it can draw all the water of **every well at distance at most `r`** from `s`, including `s` itself.

**For each of `q` visits, find the smallest reach `r` that gives at least `need` litres.** If even all wells together give less, the answer is `-1`. A visit does not use up any water: every visit is answered on the same full wells.

Write the function `smallest_reach(n, a, u, v, s, need)` (in C++, Java and JavaScript: `smallestReach`). `a[i]` is the water of well `i` (index 0 is unused), pipe `j` joins `u[j]` and `v[j]`, and visit `k` is at well `s[k]` and needs `need[k]` litres. Return one answer per visit. In C, write them into `out`.

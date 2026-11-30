Now turn the question around. You get `m` updates: "add `x` to every element from `l` to `r`". Only at the end do you need the final array. A loop per update costs up to O(n·m).

**The trick.** Keep a **difference array** `d`, all 0 at the start. For each update:

- `d[l] += x`: from `l` onwards, every element gets `x` more.
- `d[r+1] -= x`: from `r+1` onwards, take the `x` away again.

That is 2 changes, in O(1). At the end, take the prefix sum of `d`. The running sum at position `i` is exactly what was added to element `i`.

Why does it work? A prefix sum and a difference undo each other. If `d[i] = a[i] - a[i-1]`, then `d[1] + ... + d[i]` gives back `a[i]`. Adding `x` to `a[l..r]` changes only 2 differences: the step up into `l` and the step down after `r`.

Take a bus route with 8 stops. 4 groups ride:

| group | stops | people |
|---|---|---|
| 1 | 2 to 6 | 15 |
| 2 | 1 to 3 | 8 |
| 3 | 4 to 8 | 20 |
| 4 | 3 to 3 | 5 |

After the 4 updates, and the prefix sum:

| i | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|
| d[i] | 8 | 15 | 5 | 7 | 0 | 0 | -15 | 0 | -20 |
| on the bus | 8 | 23 | 28 | 35 | 35 | 35 | 20 | 20 | - |

Look at `d[4] = 7`. 20 people get on at stop 4, and 8 + 5 = 13 people got off after stop 3: 20 - 13 = 7. Also, `d` has a cell 9 for the group that rides up to stop 8. So `d` needs size `n + 2` in 1-based code.

The total is O(n + m), but only when all updates come before the reads.

**Worked example 2** runs the bus route, and the common bug `d[r] -= x` beside it. The bug drops each group 1 stop too early: at stop 3 it shows 15 people instead of 28.

A railway has `n` stations and `n − 1` tracks, and every station can be reached from every other. Station `1` is the **terminus**. Station `i` has `crowd[i]` passengers a day.

From any station there is exactly one way to the terminus without going back. The **helper** of station `v` is the first station on the way from `v` to the terminus, not counting `v`, whose crowd is **strictly larger** than `crowd[v]`.

**For every station, find its helper, or 0 if it has none.**

The tracks are given in any order, and the two ends of a track in any order. Write the function `busierStation(n, crowd, a, b)` (in Python and C: `busier_station`), where track `i` joins `a[i]` and `b[i]`. It returns the helpers of stations `1` to `n`.

A forest reserve has `n` camps and `m` two-way trails, and every camp can be reached from every other camp. For a hike from camp `s` to camp `t`, a camp other than `s` and `t` is **unavoidable** if every route from `s` to `t` passes through it.

The scouts may tie one rope bridge between two different camps `u` and `v`. It works as a new two-way trail. Neither `u` nor `v` may be an unavoidable camp of the hike, and the scouts want the hike to have **no unavoidable camp at all** afterwards.

There are `q` hikes, and each one is answered on the original trails. **For every hike, count the pairs of camps `{u, v}` that do the job.** If the hike has no unavoidable camp to begin with, no bridge is needed: print `0`.

Write the function `bridgeChoices(n, trails, hikes)` (in Python: `bridge_choices`; C fills an array) that returns the `q` counts.

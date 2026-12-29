For each hike, count the new trails that leave it with no unavoidable camp.

- `n` camps and `m` two-way trails; every camp can reach every other.
- For a hike from camp `s` to camp `t`, a camp other than `s` and `t` is **unavoidable** if every route from `s` to `t` passes through it.
- One rope bridge may be tied between two different camps `u` and `v`, as a new two-way trail. Neither `u` nor `v` may be an unavoidable camp of the hike.
- The goal is a hike with **no unavoidable camp at all**.

There are `q` hikes, each answered on the original trails. **For every hike, count the pairs `{u, v}` that do the job.** If the hike has no unavoidable camp to begin with, print `0`.

Write the function `bridgeChoices(n, trails, hikes)` (in Python: `bridge_choices`; C fills an array) that returns the `q` counts.

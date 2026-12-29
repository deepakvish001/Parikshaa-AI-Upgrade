Count the pairs `{u, v}` for which one new tunnel between them lets a diver swim every tunnel in one dive.

- There are `n` pools and `m` tunnels. Each tunnel joins two different pools, and two pools may have several tunnels. A pool may have none.
- In one **dive** the diver starts in any pool, swims tunnels one after another, and stops in any pool. He must swim **every tunnel exactly once**.
- **Exactly one** new tunnel is added between two different pools `u` and `v`, and he must swim it too.
- `{u, v}` is the same as `{v, u}`. A pair counts even if `u` and `v` are already joined.

Write the function `countNewTunnels(n, a, b)` (in Python and C: `count_new_tunnels`), where tunnel `i` joins `a[i]` and `b[i]`. **Return the number of pairs.**

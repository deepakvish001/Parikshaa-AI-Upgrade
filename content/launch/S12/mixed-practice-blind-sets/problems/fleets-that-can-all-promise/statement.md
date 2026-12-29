**Find the largest `x` such that the row can be cut so that every fleet keeps the promise `x`.** Return `-1` if no cutting with enough boats in each fleet exists.

- `n` boats lie in one row, and boat `i` has engine power `a[i]`.
- The row is cut into **fleets**. Every boat belongs to exactly one fleet, and a fleet is a group of **neighbouring** boats.
- There must be **at least `k` fleets**, and every fleet needs **at least `L` boats**.
- A fleet keeps the promise `x` if **at least half** of its boats have power `x` or more.

Write the function `bestPromise(n, k, L, a)` (in Python and C: `best_promise`) that returns `x` or `-1`.

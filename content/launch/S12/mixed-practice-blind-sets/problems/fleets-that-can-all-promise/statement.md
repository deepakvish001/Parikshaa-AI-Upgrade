`n` fishing boats lie in one row along the quay, and boat `i` has engine power `a[i]`. For the storm season the harbour master cuts the row into **fleets**. Every boat belongs to exactly one fleet, a fleet is a group of **neighbouring** boats, there must be **at least `k` fleets**, and every fleet needs **at least `L` boats**.

A fleet keeps the promise `x` if **at least half** of its boats have power `x` or more. **Find the largest `x` such that the row can be cut so that every fleet keeps the promise `x`.**

Write the function `bestPromise(n, k, L, a)` (in Python and C: `best_promise`) that returns `x`, or `-1` if no cutting with enough boats in each fleet exists.

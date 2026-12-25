Before a train leaves, every coach is checked. The checks finish in any order.

**Write the function `allOrAt(items)`.** `items` is an array; each entry is a number or a promise. Return a promise that:

- fulfils with an array of all the values, **in the order of `items`**, when every entry has fulfilled. A number counts as already fulfilled with itself.
- rejects with the object `{ at, reason }` as soon as one entry rejects. `at` is that entry's position (from `0`) and `reason` is its rejection value.
- fulfils with `[]` when `items` is empty.

If several entries have already rejected when the function is called, report the one with the smallest position. Later results change nothing.

Do not use `Promise.all`, `allSettled`, `race` or `any`: the program removes them before it calls you.

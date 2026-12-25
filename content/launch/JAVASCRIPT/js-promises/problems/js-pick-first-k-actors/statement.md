A director has many auditions running and needs `k` actors. The first `k` who say yes are taken. If so many say no that `k` yeses can never happen, the search ends at once.

**Write the function `firstK(items, k)`.** Each entry of `items` is a number or a promise; a number counts as already fulfilled. Return a promise that:

- fulfils with an array of the first `k` fulfilled values, **in the order they fulfilled**;
- rejects with `new AggregateError(errors)` **as soon as** more than `items.length - k` entries have rejected. `errors` holds the reasons rejected so far, **in the order of `items`**;
- if `k` is `0`, fulfils with `[]` at once; if `k` is larger than `items.length`, rejects at once with an `AggregateError` of `[]`.

Entries already settled at the call are counted one by one in the order of `items`. Once your promise has settled, later results change nothing, **not even the array you gave**.

Do not use `Promise.all`, `allSettled`, `race` or `any`: the program removes them.

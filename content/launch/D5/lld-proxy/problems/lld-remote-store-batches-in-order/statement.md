**Write the class `BatchedStore`**, which stands in for a store on a far-away machine and sends many reads and writes in one trip.

Given are:

- `Op`, one operation, with `kind` (`put` or `get`), `key` and `value` (empty for a `get`). It is made with `Op(kind, key, value)`.
- `Remote` with `send(ops)`: one slow trip. It does the operations in the order of the list and returns one reply for each, in the same order: `ok` for a `put`; the value, or `none`, for a `get`. **The remote keeps the list it is given.**
- `Later`, an answer that may still be on its way, with `ready()` and `value()`.
- `Store`, the interface of your class: `put`, `get`, `flush`, `waiting`.

`BatchedStore(remote, maxBatch)`:

- `put(key, value)` adds a `put` to the waiting operations.
- `get(key)` returns a `Later`, for which you write a class of your own. It adds a `get` to the waiting operations, **except** when a `get` of the same key is waiting and no `put` of that key was added after it: then the two share that one operation.
- As soon as `maxBatch` operations wait, all of them are sent in one trip, before the method returns.
- `flush()` sends all waiting operations in one trip. If none waits, there is no trip.
- `waiting()` returns the number of waiting operations.

A `Later` is `ready()` when its reply has come; asking this sends nothing. `value()` returns the reply. If it is not ready, it first does a `flush()` of its store. A value that has come never changes.

Operations are sent in the order in which they were added. Several stores may use one remote; each has its own waiting operations.

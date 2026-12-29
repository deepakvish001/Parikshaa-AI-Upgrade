**Write the classes `Pipeline`, `Guard`, `Rename` and `Memory`**, so that a request passes filters before it reaches the desk that answers it.

Given are `Request` with the fields `user` and `path`, and two interfaces:

- `Handler`: `handle(request)` returns the answer, a string.
- `Filter`: `apply(request, next)` returns the answer. `next` is a `Handler` that stands for the rest of the way. A filter may answer without it, hand it another request, or call it more than once.

`Pipeline(end)` is a `Handler`:

- `use(filter)` adds a filter behind those already there.
- `handle(request)` sends the request through the filters in the order in which they were added, and then to `end`. **Each call of a `next` runs every filter behind that point again.**

The filters:

- `Guard(start)`: when `user` is `guest` and `path` begins with `start`, the answer is `401`. Otherwise the request goes on.
- `Rename(from, to)`: when `path` is exactly `from`, a **new** request with the same user and the path `to` goes on. Otherwise the same request goes on. The request that came in must never change.
- `Memory()`: remembers answers that begin with `200`, each for the user and path of the request that came in. When it has one, it returns that answer without calling `next`. Other answers are not remembered. Each `Memory` has a store of its own.

One filter object may stand in many pipelines, and twice in the same one. A pipeline may be the `end` of another. The program has a filter of its own, `Retry`: when the answer begins with `503`, it calls `next` once more.

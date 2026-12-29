**Write the classes `Retry`, `Cache`, `Timing` and `Client`** around a service that is slow and sometimes fails.

Given are:

- `Service`: `call(key)` returns a number of `0` or more, or `-1` when it failed.
- `Clock`: `now()` is the time in ms, `sleep(ms)` waits. Calls of the service take time on it too.
- `Counts`: `add(name, amount)` adds to the count with that name.

All four classes are a `Service`. The first three stand around another service, `inner`:

- `Retry(inner, tries, wait, clock, counts)` calls `inner` until the answer is not `-1`, at most `tries` times. Before every try after the first it sleeps `wait` ms and adds 1 to `retries`. If all tries fail, it adds 1 to `gaveup` and returns `-1`, without another sleep.
- `Cache(inner, life, clock, counts)` keeps the last good answer of each key, with the time **at which it arrived**.
  - Younger than `life` ms: it adds 1 to `hits` and returns the kept answer.
  - Otherwise it adds 1 to `misses` and calls `inner` once. A good answer is kept and returned.
  - If `inner` fails, `-1` is not kept. If an old answer is there, it adds 1 to `stale` and returns the old one, which stays with its old time. If there is none, it returns `-1`.
- `Timing(inner, clock, counts)` adds 1 to `calls` and the ms that the call of `inner` took to `ms`.

`Client(service, tries, wait, life, clock, counts)` puts one of each around `service`, all with the same `counts`, **in the order that makes this true**:

- `calls` and `ms` cover every call of the client, also those answered from the cache.
- One call of the client adds at most 1 to `misses`, however many tries it needs.

The program also stacks your three classes by itself, in other orders. Several clients can use one service, each with its own cache and `Counts`.

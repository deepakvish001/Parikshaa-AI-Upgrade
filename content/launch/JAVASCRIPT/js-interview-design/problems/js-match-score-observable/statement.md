A cricket app shows runs from two places: the balls already bowled (**past**) and the balls still coming (**live**). Each screen wants its own view of them, and no feed should work for a screen that has stopped listening.

**Write the class `Observable`.** `new Observable(producer)` only stores `producer`. `source.subscribe(observer)` calls `producer(subscriber)`, once for every subscribe, and returns an object with `unsubscribe()`. The `observer` has `next(v)` and `complete()`. The producer may return a **teardown** function.

- `subscriber.next(v)` and `subscriber.complete()` pass on to the observer, until the subscription is **closed**: completed or unsubscribed. After that both do nothing.
- `subscriber.closed` is `true` as soon as nobody wants more values, so a loop inside the producer can stop.
- The teardown is called **exactly once**, when the subscription closes (after `complete()` of the observer). If it closed while the producer was still running, call the teardown as soon as the producer returns.

Three methods return a **new** `Observable` and subscribe to nothing until it is subscribed:
- `map(f)` passes on `f(v)`.
- `filter(f)` passes on `v` if `f(v)` is true.
- `take(n)` passes on the first `n` values it gets, then completes at once and closes its source. `take(0)` completes without subscribing to its source at all.

The producers and observers are written for you.

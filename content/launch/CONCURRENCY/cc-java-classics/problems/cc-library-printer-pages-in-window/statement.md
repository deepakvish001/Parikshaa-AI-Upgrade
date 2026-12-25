The one printer of a library may print at most `limit` pages in any stretch of `window` milliseconds. Many students press "print" at the same moment, each on their own thread. The time comes from a `Clock` that you are given, and the granted requests are written in a `Book` that you are given.

**Write the class `PageLimiter`** with `PageLimiter(int limit, long window, Clock clock, Book book)` and `boolean allow(int pages)`.

At the time `now = clock.now()`, a request written at time `s` still counts while `now - s < window`. Every call first removes from the book all requests that no longer count. Then, if the pages in the book plus `pages` is at most `limit`, it writes `(now, pages)` and returns `true`. Otherwise it returns `false` and writes nothing.

`Book` holds the requests oldest first: `isEmpty()`, `oldestTime()`, `dropOldest()`, `add(time, pages)` and `pages()`, the sum of the pages written in it. The book does **not** protect the limit: your class must, however many threads call `allow` together. Writing into the book can be slow.

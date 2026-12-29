**Make the value `PostOffice`** (a module) for parcel counters that share **one token machine**, while each counter keeps **its own** queue. It has two functions:

- `PostOffice.openCounter(cap)` returns a new counter with the functions `book`, `send` and `load`.
- `PostOffice.issued()` returns how many tokens were given so far, over all counters.

A counter works like this:

- `book(weight)`: if `cap` parcels are already waiting here, return `-1` and use no token. Else take the next token (the first one is `101`), add the parcel to the queue and return the token.
- `send()`: remove the oldest waiting parcel and return its token, or `-1` if none is waiting.
- `load()`: return the total weight waiting at this counter.

Nobody outside may change the machine or a queue. The program takes the functions out of their objects and calls them alone, like `const book = counter.book; book(5)`. It also writes its own properties (such as `queue` or `count`) on the objects. Neither may change any answer.

**Write a class `Retrier` that picks the admit card a college mails next, waits longer after each failure, and parks hopeless cards.**

The program makes one `Retrier(first, cap, tries)` and calls the methods below. `now` is the time in seconds; it never goes back.

- `add(now, name)`: a new card, ready at `now`. Names are never repeated.
- `take(now)`: return the name of the card to try now, or `None` if none is ready. A card is ready when its ready time is `now` or earlier. Choose the one with the **earliest ready time**; on a tie, the one that got its ready time first. The card then leaves the waiting cards until its result comes.
- `result(now, name, what)`: how the try of this card ended.
  - `"ok"`: sent. Forget the card.
  - `"busy"`: the mail server was busy; this try failed. If the card has now failed `tries` times, park it. If not, it waits.
  - `"wrong"`: there is no such address. Park the card at once, however many tries are left.
- `parked()`: return the list of parked cards, in the order they were parked.
- `again(now)`: the office has mended the addresses. Every parked card becomes ready at `now`, in the order of the parked list, with 0 failures. The parked list becomes empty.

**The wait.** After failure number `k` of a card, its next ready time is `now + min(cap, first × 2^(k-1))`, where `now` is the time of that result.

**The count.** The first try counts: a card is tried at most `tries` times in all before it is parked. After `again` the count starts from 0.

Only `take` and `parked` return something.

**In Java, C++ and JavaScript.**

- For `None`, `take` returns `null` in Java and JavaScript and `nullopt` in C++.
- Java and C++: `first × 2^(k-1)` can be larger than an `int` can hold.

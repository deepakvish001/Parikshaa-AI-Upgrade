**Write a class `FairLine` that shares video workers fairly among coaching institutes, so that an institute with 500 videos does not block one with a single video.**

The program makes one `FairLine(cap)` and calls four methods. Time plays no part: calls happen in the order given.

- `add(customer, video)`: a new video joins the **end** of that customer's own queue. Video names are never repeated.
- `take()`: a worker is free. Return the pair `(customer, video)` it should work on, or `None`. That video is then **running**.
- `done(customer, video)`: this running video is finished.
- `crash(customer, video)`: the worker of this running video died. The video runs no more and goes back to the **front** of its customer's own queue.

**Who gets the turn.** Customers stand in one circle, in an order.

- A customer is in the circle exactly while at least one video waits in its own queue. When a video comes into an empty queue, by `add` or by `crash`, the customer joins at the **end** of the circle. Its earlier place is lost.
- `take` looks from the front of the circle for the first customer with fewer than `cap` running videos, and gives out the first video of that customer's own queue. If there is no such customer, return `None` and change nothing.
- The customer that was served then goes to the end of the circle, or leaves the circle if its queue is now empty.
- Customers that were passed over, because they had `cap` running videos, keep their places.
- An `add` or `crash` for a customer that is already in the circle does not move it. `done` moves nobody.

Only `take` returns something.

**In Java, C++ and JavaScript.**

- Java and C++: `take` returns a `Job` with `customer` and `video`. For `None` return `null` (Java) or `nullopt` (C++).
- JavaScript: `take` returns `{ customer, video }` or `null`.

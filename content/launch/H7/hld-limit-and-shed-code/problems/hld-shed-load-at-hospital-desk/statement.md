**Write a class `Desk`, the queue in front of a hospital's busy server: it holds only a few requests, and when it is full it drops the least important one.**

Every request has a level from 1 to 5. **1 is the most important** (an ambulance needs a bed), 5 the least (somebody downloads an old report).

The program makes one `Desk(size, patience)`. `now` is the time in seconds; it never goes back. It calls these methods:

- `add(now, name, level)`: a new request arrives. Return the name of the request that is dropped because the queue is full, or `None` if none is.
- `take(now)`: the server is free. Remove the request it should do next and return its name, or `None` if the queue is empty.

**Too old.** Nobody waits for ever. A request that has waited **more than** `patience` seconds has left. Both methods first remove all such requests, silently: they are not returned and take no place. One that has waited exactly `patience` seconds is still there.

**Full.** If the queue then holds fewer than `size` requests, the newcomer goes in and nothing is dropped. If it holds `size`, look at those requests **and the newcomer** together, and drop exactly 1:

- the one with the least important level, that is, the largest number;
- among equals, the one that arrived **last**. So the newcomer itself is dropped when nobody in the queue is less important than it is.

**Next.** `take` returns the most important request; among equals, the one that arrived **first**.

Requests with the same `now` arrive in the order of the calls. Every name is used once.

**In Java, C++ and JavaScript.**

- For `None`, `add` and `take` return `null` in Java and JavaScript. In C++ both return an `optional<string>`, and `nullopt` stands for `None`.

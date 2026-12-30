**Write a class `LeastBusy` that sends each student of a coaching centre to the video server that has the fewest students watching at that moment.**

Lessons have very different lengths, so equal turns would not give equal load. The program makes one `LeastBusy(names, limit)`: `names` is the list of servers, and a server can hold at most `limit` students at a time.

It calls one method, `start(now, minutes)`: at minute `now` a student wants to watch a lesson of `minutes` minutes.

- Return the name of the server that has the **fewest** students at that moment. On a tie, choose the one that stands first in `names`.
- The student is on that server from `now` until `now + minutes`. **At minute `now + minutes` itself the place is already free.**
- When every server has `limit` students, return `None`. This student goes away, is never counted and does not try again by itself.

Nobody tells you when a lesson ends: you have to work it out from the times you were given. `now` never goes back, but it can stay the same for several calls, and those happen in the order of the calls. Several lessons may end between two calls.

**In Java, C++ and JavaScript.**

- Java and JavaScript: `start` returns `null` when every server is full.
- C++: `start` returns an `optional<string>`, `nullopt` when every server is full.

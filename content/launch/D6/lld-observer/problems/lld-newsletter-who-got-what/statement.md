**Write the classes `Inbox` and `Newsletter`**, so that everyone who has joined gets every new issue.

The interface `Subscriber` is given. It has one method, `receive(issue)`: the newsletter calls it to hand over an issue, which is a word.

- `Inbox()` is a subscriber that keeps its issues.
  - `receive(issue)` keeps the issue. The same issue may come twice, and then it is kept twice.
  - `received()` returns the issues in the order they came, as a new list. The program empties that list after printing it, and the inbox must not lose anything.
- `Newsletter()` starts with nobody.
  - `join(subscriber)` returns `true`. If this subscriber is already in, nothing changes and it returns `false`.
  - `leave(subscriber)` returns `true`. If this subscriber is not in, it returns `false`.
  - `publish(issue)` calls `receive(issue)` once on each subscriber, in the order of joining, and returns how many were told.

Whoever leaves and joins again stands at the end of the order. Old issues are not sent to those who join later.

The program around your classes has a subscriber of its own, `Bell`, which only rings and keeps nothing. Your `Newsletter` must treat it like any other.

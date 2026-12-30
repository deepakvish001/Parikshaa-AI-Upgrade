**Write a class `Chat`, the core of a housing society's group chat: numbering, fan-out, missed messages and unread counts.**

The program makes one `Chat(push)`. Call `push(user, group, number, text)` to send to a phone. A push can get lost; only `got` says that it arrived.

**Groups**

- `join(group, user)` and `leave(group, user)`. Groups need no creation. Joining when already in, or leaving when not in, changes nothing.
- A member sees only messages posted after their latest `join`. Joining again sets new marks.
- `post(group, user, id, text)` returns the message's number: 1, 2, 3 and so on in each group. It never starts again from 1, even if all members leave. A user who is not in the group now gets 0 and nothing changes. If the same user has already posted with the same `id` in the same group, even before leaving and joining again, it is a retry: return the old number, store nothing, push nothing.
- A new message is pushed at once to every other member who is online. The sender is never sent their own messages.

**Phones**

- Everybody starts offline. `online(user)` and `offline(user)` change that.
- `online` also pushes everything the user has missed: in each of their groups, every message by others above their **got mark**, also if it was pushed before. Groups go in alphabetical order, numbers rising. This happens at every `online`, also if they already are.

**Marks.** Each member has a got mark and a read mark in each group. `join` sets both to the group's last number at that moment (0 if there is none).

- `got(user, group, number)` raises the got mark to `number`.
- `read(user, group, number)` raises both the read mark and the got mark to `number`.
- A mark never goes down: a smaller number changes nothing. A number above the group's last one counts as the last one. From a user who is not in the group, `got` and `read` change nothing.

`unread(user)` returns a dict from group to count: messages by others above the read mark, for each group the user is in now. Leave out groups with 0. A user's own posts are never counted, and posting moves no mark.

**In Java, C++ and JavaScript.**

- Java: `push` is an object with one method: call `push.send(user, group, number, text)`. In C++ and JavaScript it is a function, as in the statement; in JavaScript the starter keeps it as `this.push`.
- `unread` returns a `Map` from group to count in Java, a `map` in C++ and an object such as `{ lift: 1 }` in JavaScript. Empty means that nothing is unread.

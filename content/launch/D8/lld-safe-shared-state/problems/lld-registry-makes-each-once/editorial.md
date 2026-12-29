## Problem

**Make each service once, when it is first asked for, also when many threads ask together.**

```text
Input         Output
7             0
size          mail#1
get mail      mail#1
get mail      1
size          yes
forget mail   no
forget mail   mail#2
get mail
```

The service mail is made by the first `get`. `forget` drops it, so the third one is `mail#2`.

## Understand The Problem

- "Look" and "make" belong together, so one lock must cover both.
- The making is slow, so that lock must belong to one key only.
- An exception leaves the slot empty, and an empty slot means "try again".

> **Note:** A thread-safe map makes each of its calls safe, not two calls in a row.

## Coming Up With The Solution

### Example 1: two threads want the same printer

Thread A gets the empty slot of printer, locks it and starts to make. Thread B gets the same slot and waits. Thread C wants scanner: another slot, so it starts at once. A stores the printer and lets go. B looks into the slot, finds it filled, and takes the same object.

**Why this example?** It shows that B waits and C does not.

### Brute force

Make `get` synchronized. Each service is made once. But while a slow one is made, everybody waits, also those who only want a service that has long been ready.

### Optimal

Do it in two stages. First `computeIfAbsent` gives each key a small `Slot`, which costs nothing to make. Then the slot is locked, looked into, and filled if it is empty. This shape separates the quick shared work, finding the slot, from the slow private work, filling it. The slot is stored before the service exists, so all threads of a key meet at the same lock.

```text
  ServiceRegistry                       Slot (private)
  slots: key -> slot  ----------- 0..*  service, or nothing yet
  get(key)                              its lock: one maker at a time
  forget(key), size()
       |
       | calls when a slot is empty
       v
  «interface» Maker  ------------->  Service
  make(key)                          label
```

## Writing The Solution

Make one `ServiceRegistry`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a call besides the making and the extra space is O(n).

Common mistake: Calling the maker inside `computeIfAbsent`. It makes each service once, but the map holds a lock on a part of its table for that time, and other keys may live in the same part. `a` and `q` do.

**Share the slot at once, and do the slow work inside it.**

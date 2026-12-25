## Problem

**How can a class hand out exactly one object for each room number?**

```text
Input     Output
4         1 1
knock 7   2 1
knock 3   1 2
knock 7   2
made
```

The first knock on `7` makes object number `1`, the knock on `3` makes object number `2`. The next knock on `7` finds the old object, whose count goes to `2`.

## Understand The Problem

- `of(R)` may make an object or may only hand back an old one.
- Two rooms have separate knock counts, but the serial numbers and `made()` count across all rooms.
- A number outside the hostel makes nothing at all.

> **Note:** `==` on two objects asks whether they are one and the same object.

## Coming Up With The Solution

### Example 1: going back to an old room

Somebody knocks on room `12`: its place in the array is empty, so an object with serial `1` is made and its knocks become `1`. A knock on room `40` makes serial `2`. Now room `12` again: its place is filled, so no `new` runs, and the same object counts its second knock.

**Why this example?** it shows that the order of first use decides the serial, not the room number.

### Brute force

Keep the objects in a list and look through it for the number each time. It is correct, but the class does a search that the room number can answer directly.

### Optimal

A private constructor means that no code outside the class can write `new Room()`. So every object must pass through `of`. The method is static because it is called before there is any object. It keeps a static array with one place per number. When the place is `null` it makes the object and stores it there; in every case it returns what is stored. The knock count is an ordinary field, one per object, while the number of objects made is static.

## Writing The Solution

Make one `Room`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(200).

Common mistake: making a new object on every call. The answers look fine for one knock, and break on the second.

**A factory method decides whether you get a new object or an old one.**

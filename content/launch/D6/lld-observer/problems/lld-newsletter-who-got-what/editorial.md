## Problem

**Let one newsletter tell any number of subscribers without knowing who they are.**

```text
Input             Output
8                 yes
inbox asha        1
inbox ravi        yes
join asha         2
publish monday    monday tuesday
join ravi         tuesday
publish tuesday
show asha
show ravi
```

On monday the list holds asha alone, on tuesday asha and ravi. So asha has two issues and ravi has one.

## Understand The Problem

- `Subscriber` is the only thing the newsletter knows about those who joined.
- The answer of `join` and `leave` says whether the list changed.
- `received()` gives a picture of the inbox, not the inbox itself.

> **Note:** This is the observer pattern: the one with the news keeps a list, and whoever wants the news puts themselves on it.

## Coming Up With The Solution

### Example 1: a hostel notice

Meena joins, then a bell joins. The notice "water" goes out: the list has two, so 2 is returned, Meena keeps "water" and the bell rings. Meena leaves. "power" goes out to one, and Meena still has only "water".

**Why this example?** It shows that the newsletter does the same thing for both, while each of them does something different.

### Brute force

Let the newsletter keep every reader's issues by name. This works while all readers are inboxes. The first reader that should ring, count or print needs a new branch in `Newsletter`.

### Optimal

Two classes with one job each. `Newsletter` owns the list: who is in, and in which order. `Inbox` owns its issues. Between them stands one method, `receive`. A new kind of subscriber is a new class, and `Newsletter` is not opened again.

```text
   Newsletter  ------------->  «interface»
   join, leave        0..*      Subscriber
   publish                    receive(issue)
                                ^        ^
                                |        |
                             Inbox      Bell
                           received   (the program's)
```

## Writing The Solution

Make one `Newsletter`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(s) for a command and the extra space is O(s + issues).

Common mistake: Returning the inner list from `received()`. It looks right until a caller sorts or empties it, and then the inbox has changed without a single call to `receive`.

**Keep a list of those who want to know, and tell them all in the same way.**

## Problem

**Which class template keeps things of any type so that the newest one comes out first?**

```text
Input         Output
9             sana
1 push ravi   35 40
1 push sana   2
2 push 40     sana
2 push 35     empty
1 look
2 dump
2 count
1 take
3 take
```

`sana` went in after `ravi`, so `look` and `take` show `sana`. The dump of tray 2 prints `35 40` from a copy, so the count stays `2`. Tray 3 is empty.

## Understand The Problem

- Four trays exist at once, and two of them have the same type.
- `dump` copies the whole tray, so a copy must be independent.

> **Note:** the class never needs to know what `T` is.

## Coming Up With The Solution

### Example 1: a tray that fills again

Push `3`, then `8`. `top` is `8`; pop it, and `top` is `3`. Push `5`: the tray now holds `3` below and `5` above, `howMany` is `2`. A dump prints `5 3` and leaves both inside.

**Why this example?** the order of leaving is the reverse of the order of arriving.

### Brute force

Put each new thing at the front of an array and move all the others one place down. A push then costs as many moves as the tray holds, up to about two million moves in all.

### Optimal

A `vector<T>` adds and removes at its back end in constant time. So `push` calls `push_back`, `top` returns `back` and `pop` calls `pop_back`. The vector is an ordinary member, so each tray has its own, and copying a tray copies it. The vector also builds elements only when one is pushed, which suits a type without a default constructor.

## Writing The Solution

Make one `Tray`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) for push and pop, O(q) more for each dump and the extra space is O(q).

Common mistake: making the storage `static`, so all trays of the same type share one pile.

**One template, one vector, and the newest thing is always at the back.**

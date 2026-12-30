## Problem

**Keep calls that nobody may see before their time, and hand out those whose time has come, earliest first.**

```text
Input           Output
10              sleep 20
book 0 b12 50   call -
book 5 a7 30    call b12
wait 10         no booking
due 29 5        sleep 5
book 29 a7 60   call a7
due 50 5        sleep -
cancel 51 b12
wait 55
due 61 5
wait 61
```

`a7` first wants 30, then moves to 60. The old entry must not ring, so at 50 only `b12` is called and at 61 `a7` is. The sleep at 10 is 20 seconds, up to the call that was then the earliest.

## Understand The Problem

- A booking is invisible until its time, and it can still change or vanish while it waits.
- `wait` lets the worker sleep exactly long enough, instead of asking every second.
- `limit` keeps one worker from taking a whole crowd that is due at the same minute.

> **Note:** A late worker loses no call. A call is due from its time on, not only at its time.

## Coming Up With The Solution

### Example 1: a call that moves

`s1` books 40 as number 1, `s2` books 40 as number 2, `s1` moves to 70 as number 3. The heap holds three entries, but the live number of `s1` is 3. At 40 the top is number 1: dead, thrown away. Number 2 is live, so `s2` is called. The new top is number 3, and the worker may sleep 30 seconds.

**Why this example?** It shows that the dead entry costs one look when it reaches the top, and nothing before.

### Brute force

Keep only live bookings in a list and sort them at each question. With 2000 bookings each `due` sorts them all, even when nothing is due.

### Optimal

Push (time, number, seat) on a heap and remember each seat's live number. Before the top is used, throw away entries whose number is not live. `due` and `wait` share that step, so they can never disagree. Each entry enters and leaves the heap once.

## Writing The Solution

Make one `WakeCalls`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(log n) per booking, spread over all calls and the extra space is O(bookings made).

Common mistake: Cleaning dead entries in `due` but not in `wait`. The calls come out right, so it looks finished, but the worker wakes up again and again for bookings that no longer exist.

**In a delay queue the time gives the order, and a number of its own tells a live message from an old one.**

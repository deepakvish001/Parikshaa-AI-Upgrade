## Problem

**Keep all links worth fetching, and give an idle worker the best one whose machine may be asked now.**

```text
Input                    Output
14                       queued
3 2 5                    queued
host school.in m1        queued
host gram.in m2          seen
add school.in/fees 5 1   deep
add school.in/home 9 0   school.in/home
add gram.in/map 1 0      gram.in/map
add school.in/fees 7 1   -
add school.in/old 8 3    -
take 0                   school.in/fees
take 0
take 1
ok 4
take 6
take 7
```

At 0 the page of priority 9 goes out. The next best page is on the same machine, so the second worker gets the page of priority 1 on `m2`. At 6 machine `m1` still rests; at 7 it is free.

## Understand The Problem

- The url decides what is seen, the site has the limit, the machine has the pause. These are three different keys.
- Links to the next month of a calendar never end. The depth stops such a chain, and the limit stops a site that is endless in width.
- A busy answer is a request to come less often, so the pause grows.

> **Note:** Nothing sleeps. A machine becomes free because a later `take` compares two times.

## Coming Up With The Solution

### Example 1: two sites, one machine

Let `gap` be 2, with `a.in` and `b.in` on `m1`. `a.in/p` goes out at 0, and nothing else of `m1` may go. It is busy at 1, so the pause is 4 and `m1` is free from 5 on. At 5 `a.in/p` goes again. It succeeds at 6, the pause is 2, and `b.in/p` can go at 8.

**Why this example?** A clock for each site would send `b.in/p` at 0, while the machine is already in trouble.

### Brute force

Look through all pages at each question and read the log to learn who is free. With 2000 lines that is up to 2000 steps for one answer.

### Optimal

Give each machine a heap of its waiting pages, its pause and the time it is free from. `take` compares the heap tops of free machines, so the wait stays with the machine and never holds a worker. Keep the entry of every queued url: a busy page goes back with the same entry, and so with its old place.

## Writing The Solution

Make one `Frontier`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(M + log q) per take, for M machines and the extra space is O(q).

Common mistake: Having one queue for all pages and waiting for its first page. A few big machines own most pages, so soon all workers stand before them.

**Ask who feels each rule, the url, the site or the machine, and store it under that key.**

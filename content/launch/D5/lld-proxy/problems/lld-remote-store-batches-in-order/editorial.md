## Problem

**Stand in for a far-away store, send many calls in one trip, and let every read see exactly the writes before it.**

```text
Input          Output
9              no
store shop 3   yes
put shop a 5   5
get shop a     none
ready 1        0
get shop b
ready 1
value 1
value 2
waiting shop
```

The write of a, its read and the read of b make a batch of three. The replies are `ok`, 5 and `none`.

## Understand The Problem

- Trips are slow, operations are cheap. So the number of trips counts.
- A `get` has to return something before the answer exists: a `Later`.
- The list belongs to the remote once it is sent.

> **Note:** This is a remote proxy. The callers use a `Store` and never see lists, trips or replies.

## Coming Up With The Solution

### Example 1: a tea stall that sends one boy to the market

The limit is 4. `put milk 2`, `get milk`, `put milk 6`, `get sugar`: the boy leaves with four notes and comes back with 2 for milk and `none` for sugar. The store now holds 6, and the first reader still has 2.

**Why this example?** It shows that a read belongs to its place in the line, not to the time of the trip.

### Brute force

Send each call at once. Nothing can get out of order, but a page that makes a hundred calls waits a hundred times.

### Optimal

Keep one line of operations and beside it, place by place, who waits for the reply. `flush` first starts a new empty line, then sends the old one and fills the replies by position. `value()` calls the same `flush`, so there is only one way out of the store. For sharing, a table holds the last waiting read of each key; a write of the key removes it.

```text
              «interface» Store                «interface» Later
          put, get, flush, waiting               ready, value
                    ^                                 ^
                    |        makes and fills          |
              BatchedStore ---------------------> your class
               |        |    <---------------------  flush, if
        0..max |        | send(ops)                  not ready
               v        v
              Op    «interface» Remote <--- FarStore (the program's)
```

## Writing The Solution

Make one `BatchedStore`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a call, O(b) for a trip of b operations and the extra space is O(b).

Common mistake: Bringing a needed value with a trip of its own. It overtakes the writes that still wait, and the reader misses what the same program wrote a moment ago.

**One line and one way out keep the order without any further rule.**

## Problem

**Let every server decide alone about each payment, while all of them together stay within the bank's limit.**

```text
Input         Output
11            0 sent
2 6 60        0 sent
pay 1 0       0 sent
pay 1 0       0 refused
pay 2 0       1 sent
pay 2 0       0 sent
pay 5 1       0 sent
sync 10 0 1   1 refused
pay 11 0      1 sent
pay 11 0
pay 12 1
pay 60 1
```

Both servers get 3 passes. Server 0 uses its 3 and refuses 1. In the sync the 2 unused passes of server 1 are shared by need, 5 to 2, and both end at server 0.

## Understand The Problem

- A pass is the right to send 1 payment. It is always in the hands of exactly 1 server.
- A sync moves passes; it never makes any. An absent server still holds its own, so nobody may touch them.
- Refused payments count as need, for they show where the crowd is.

> **Note:** The price is that a payment may be refused here while a pass lies unused elsewhere. More frequent syncs make this rarer.

## Coming Up With The Solution

### Example 1: who is absent

Take 3 servers and `limit` 9: 3 passes each. Server 0 sends 2, then syncs with server 1 while server 2 is cut off. The pool is 1 + 3 = 4 and the needs are 3 and 1. Server 0 gets 4 × 3 // 4 = 3, server 1 gets 1. With the 2 sent and the 3 of server 2 that makes 9.

**Why this example?** If the 2 had shared the 7 payments still free by their count, server 2 could spend its 3 on top, and the bank would see 12.

### Brute force

Keep one list of passes with their owners and deal them out by hand. It is right, but it needs one program that sees everything, which the servers do not have.

### Optimal

Keep the window, the passes and the payments that came. Look at the clock first in `allow` and in `report`. Report passes and need. In `learn` work out the shares of all from the list, give the leftover to the first ones, take your own share and set the payments to 0.

## Writing The Solution

Make one `Server`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) per payment, O(n) per server in a sync and the extra space is O(1) per server.

Common mistake: Each server remembers the others' counts from the last sync and sends while the sum is below the limit. Between 2 syncs all of them see the same free room and all fill it. The more servers, the bigger the overshoot.

**Share out the right to send, not the news about what was sent, and the limit holds in every silence.**

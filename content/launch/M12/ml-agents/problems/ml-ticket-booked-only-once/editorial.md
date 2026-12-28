## Problem

**Repair a booking function so that lost replies never lead to a second seat, a false "failed" or a needless wait.**

```text
Input            Output
1                booked 1 30
4 2 4 10 25      booked 2 0
5 1              failed 0 55
71 asha 0 lnoo   unsure 0 55
72 asha 0 oooo   seats 3
73 ravi 1 dddd
74 ravi 1 ndld
```

The letters `lnoo` mean: booked but the reply is lost, call lost, reply arrives. The third call brings ticket 1, and the waits were 10 and 20.

## Understand The Problem

- A timeout says nothing about the server; `down` says that this call booked nothing.
- The key is the only thing by which the server knows a call again.
- Two orders with the same traveller and train are still two orders.

> **Note:** The broken program works perfectly on a good network. This kind of fault shows only when replies get lost.

## Coming Up With The Solution

### Example 1: one order, two tries

Take the letters `lo` with base 4. The first call takes a seat, the desk sees `timeout` and waits 4. With a new key the second call takes another seat. With the old key it brings back the first ticket.

**Why this example?** It is the shortest story in which the broken program sells two seats.

### Brute force

Without playing the server, read the letters: the first `o` tells when a reply arrives, and any `l` or `o` up to there takes the one seat. It is good for checking, but a real desk never sees these letters.

### Optimal

Build the key once, before the loop, from the order number. Wait at the start of every try but the first, with `min(cap, base * 2 ** (k - 1))`. Keep a flag that becomes true at any `timeout`. After the loop this flag separates `unsure` from `failed`.

## Writing The Solution

Read the input, call `book`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(tries) for an order and the extra space is O(1).

Common mistake: Making the key from the traveller and the train. It cures the double seat and creates a new fault: the second order gets the first ticket.

**One wish, one key, however often you have to ask.**

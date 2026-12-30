## Problem

**Answer a repeated request as the first one was answered, and let the shop see it only once.**

```text
Input                                       Output
7                                           order 1
60                                          order 1
stock shirt 5                               order 2
ask 0 asha k1 {"item":"shirt","count":2}    sold out
ask 9 asha k1 {"item":"shirt","count":2}    order 3
ask 20 asha k2 {"item":"shirt","count":2}   orders 3
ask 21 asha k3 {"item":"shirt","count":2}
ask 60 asha k1 {"item":"shirt","count":1}
```

The app of Asha sends `k1` again at 9 because no answer came. It gets `order 1` again. At 60 the kept answer is too old, so the same key makes a new order.

## Understand The Problem

- A sender that hears nothing cannot know whether the order was made. Sending again is right, so the server has to make it safe.
- The key says "this is the same wish". Without it, 2 equal orders of one parent could not be told from a repeat.
- The body is kept to find a mistake in the app: one key for 2 wishes.

> **Note:** `sold out` is a full answer. Only `ShopDown` says that nothing happened.

## Coming Up With The Solution

### Example 1: a key used for a second wish

Take `keep` 100. At 0 Ravi asks for 1 belt with `k7` and gets `order 1`. At 5 his app sends `k7` with 3 belts. The answer is `key used`, not `order 1`. At 8 the first request comes again and still gets `order 1`.

**Why this example?** With `order 1` as the answer at 5, Ravi would believe that 3 belts are on the way.

### Brute force

Read all past requests for each new one. With 2000 requests that is up to 2000 steps for one answer.

### Optimal

Keep a dictionary whose key is the pair of sender and key. Its value holds the time, the parsed body and the answer. First look there. If a young note is found, compare the bodies and return. Else call `work`, and write the note only when it has returned.

## Writing The Solution

Make one `Once`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) per request and the extra space is O(k) for k kept keys.

Common mistake: Writing the note before the work. When the shop is down, the note then says that something was done, and every later try gets an answer to an order that does not exist.

**A key makes a retry safe only when body and answer are kept with it.**

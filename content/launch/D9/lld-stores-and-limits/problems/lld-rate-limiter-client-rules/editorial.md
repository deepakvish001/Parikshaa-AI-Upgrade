## Problem

**Let each client follow a rule of any kind, with counting of its own.**

```text
Input               Output
8                   yes
sliding calm 2 10   yes
set ravi calm       no
ask ravi 8          yes
ask ravi 9          yes
ask ravi 12         1
ask mina 12
ask ravi 22
denied ravi
```

ravi may have two requests in 10 seconds. At 12 the ones from 8 and 9 still count, at 22 they do not. mina is counted on her own, under the default rule.

## Understand The Problem

- A `Rule` is a description: two numbers that never change. One rule object may serve many clients.
- A `Meter` is a memory: what one client has used up so far.
- A fresh start is simply a new meter.

> **Note:** The rule is a strategy, and `newMeter` is a small factory for the state that goes with it.

## Coming Up With The Solution

### Example 1: a bucket of 1 that refills every 10 seconds

The request at 5 takes the only token. At 9 there is none. At 10 one comes back and is taken. At 19 the bucket is empty, at 20 it has one again.

**Why this example?** The refused request at 9 must not delay the token of 10.

### Brute force

One class with an `if` for each kind, and maps for windows, logs and tokens. It answers right for three kinds. The fourth means opening it again, and `Pause` from outside never fits in.

### Optimal

Three rule classes hold their numbers, and each makes its own meter. The limiter has two maps, client to own rule and client to meter. `setRule` and `clearRule` drop the meter, and `allow` makes a new one when it is missing. So the limiter has no line about windows or tokens.

```text
  RateLimiter -------------------> «interface» Rule
  allow, setRule        0..*         newMeter()
  clearRule, denied                    ^
       |                               |
       | one for each client   FixedWindow  SlidingLog
       v                       TokenBucket  Pause (the program's)
  «interface» Meter                    |
    tryTake(now)  <--------------------+
                        makes
```

## Writing The Solution

Make one `RateLimiter`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a request on average and the extra space is O(limit) for each client.

Common mistake: Keeping the counting inside the rule object. With one client it looks right. As soon as two clients get the same rule, one empties the bucket of the other.

**Separate what is agreed from what has been used up.**

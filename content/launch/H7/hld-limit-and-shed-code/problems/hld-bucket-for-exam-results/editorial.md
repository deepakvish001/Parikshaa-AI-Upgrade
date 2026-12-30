## Problem

**Decide for each request whether the student's own bucket can pay for it, and if not, how long the student has to wait.**

```text
Input           Output
7               ravi served
3 1 2           ravi wait 2
ask 0 ravi 2    meena served
ask 0 ravi 2    ravi served
ask 0 meena 3   ravi served
ask 2 ravi 2    ravi wait 2
ask 8 ravi 3
ask 8 ravi 1
```

`ravi` pays 2 of his 3 tokens at 0 and has 1 left. The same request again needs 1 more token, and that takes 2 seconds. `meena` is not touched by any of this.

## Understand The Problem

- The size is the burst a student may send at once. The rate is what the student gets in the long run.
- A refused request changes nothing, so an impatient student is not punished further.
- The wait tells the student's app when to come back, so it need not try every second.

> **Note:** No bucket is filled by a timer. A bucket nobody asks about costs no work at all.

## Coming Up With The Solution

### Example 1: parts of a token

Take `size` 1, `tokens` 2, `seconds` 7. A token has 7 parts, and a second adds 2. The bucket is emptied at 0. At 1 it holds 2 parts, 5 are missing, and 5 / 2 rounded up is a wait of 3. At 3 it holds 6 parts: wait 1. At 4 it is full with 7 parts.

**Why this example?** No single second brings a whole token here. Code that rounds at each request would refuse this student for ever.

### Brute force

Keep all served requests and play the bucket again with fractions. With 2000 requests of 1 student that is up to 2000 steps for one answer.

### Optimal

Choose the unit so that all numbers are whole: `seconds` parts make 1 token. A second adds `tokens` parts, a request costs `cost * seconds`, and the top is `size * seconds`. For each student keep the level and the time of the last look. On a request add the parts gained since then, cut at the top, and compare. The wait is the missing parts divided by `tokens`, rounded up.

## Writing The Solution

Make one `Buckets`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) per request and the extra space is O(users).

Common mistake: Rounding the refill down to whole tokens and moving the time on. The faster a student asks, the more parts are thrown away, so the real rate is lower than the promised one. Floats hide the same fault: a sum that should be 1 comes out a little below it.

**Remember a level and a time, count in parts that are whole, and a bucket needs neither timer nor rounding.**

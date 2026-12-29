## Problem

**Book every step of a wedding, or give all of them back, even when the server stops after any action.**

```text
Input                                               Output
3                                                   w1 do:hall do:cook
book w1 - hall:ok:0 cook:ok:0                       w2 do:hall do:cook undo:cook undo:hall
book w2 - hall:ok:0 cook:ok:0 band:no:0 tent:ok:0   w3 do:hall do:cook
book w3 2 hall:ok:0 cook:ok:0
```

In `w2` the band says `no`. No common "undo all" exists between 3 companies, so the runner gives back the cook and then the hall, each with a call of its own.

## Understand The Problem

- A crash loses the answer, not the effect. The hall may be booked although the runner never heard `ok`.
- The log and the companies cannot be changed together. One of them is always first.
- So one gap must stay, and it has to be the harmless one.

> **Note:** The harmless gap is "done, but not in the log": asking again gets `ok` and changes nothing.

## Coming Up With The Solution

### Example 1: a crash on the way back

Steps are hall, cook, band, and the band refuses. The log holds the plan, hall and cook. The cook is given back, then the server dies. `resume` reads the log: hall and cook were booked, so it goes on with the band. The answer is `no` again. It undoes the cook, which changes nothing, and then the hall.

**Why this example?** A runner without these records would `do` the cook again, because it looks like a step that is still open.

### Brute force

Without crashes a simple loop is enough: forward to the first refusal, then back. It is the measure for every run with crashes.

### Optimal

Write the plan first, so that no call goes out for a wedding the log does not know. Write a record after each `ok`. After a crash start at the first step without a record, by the same code as in a normal run. Write the end last.

## Writing The Solution

Make one `Runner`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(s) calls for s steps, O(r) to read r records after a crash and the extra space is O(r).

Common mistake: Writing "booked" before the call. It feels safer, but after a crash the log then speaks of a booking that never took place.

**Plan first, note after each step, repeat what is not noted. Where a refusal can change with time, log the refusal too before the first undo.**

## Problem

**Give each bill a code that no link ever had, and answer for each typed code whether it opens, is over, or never was.**

```text
Input                 Output
11                    2
6 3 1                 2
new 0 r1 b1 10        R011
new 0 r1 b1 10        taken
name 1 r2 b2 5 Roll   0
name 1 r3 b3 5 r0LL   b2
new 1 r4 b4 20        gone
open 2 roll           1
open 10 2             b5
new 10 r5 b5 5        unknown
open 12 i
open 12 3
```

The code `2` runs out at 10. The next create draws `2` and `0`, both given before, and gets `1`. Whoever types the old `2` sees `gone`, not the bill of `r5`.

## Understand The Problem

- A drawn code and a chosen name share one space, so one record must answer for both.
- `gone` and `unknown` are different news: the first customer has an old bill, the second made a typing mistake.
- The printing job repeats requests after a lost answer. A second code would put two codes on one bill.

> **Note:** Clean the text once, at the edge of the class. After that every comparison is a plain one.

## Coming Up With The Solution

### Example 1: a name against a draw

Size 2, length 1. Somebody takes the name `o` for 1 second; its clean form is `0`. Later the source draws `0`: given, 1 failed draw. It draws `1`: free. The next create finds both given, fails 3 times, and moves to length 2.

**Why this example?** The name was over long ago, and still its code blocked the draw. That is the rule that keeps paper safe.

### Brute force

Keep a list of all creates and walk through it each time. With 3000 lines that is up to 3000 steps for one question; with years of bills it is billions.

### Optimal

Use one dict from code to target and end, and never delete from it. It answers "was it given" for draws and names, and the end time tells open from over. A second dict from request to first answer comes before all other work, so a repeat cannot draw.

## Writing The Solution

Make one `Links`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) dict steps per call, plus the failed draws and the extra space is O(q).

Common mistake: Deleting a link when it ends, to save space. The page may go, but the code must stay in the record.

**A link can end, but the code that was printed for it is used up for good.**

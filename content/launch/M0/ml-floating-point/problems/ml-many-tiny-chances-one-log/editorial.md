## Problem

**From the logs of many chances, find the log of their sum for each row.**

```text
Input                 Output
1                     -4999.306852819 0.000000000 -inf
3 2
-5000.000 -5000.000
0.000 -inf
-inf -inf
```

Two chances with log -5000 add up to twice one of them, so the log grows by log 2 = 0.693: the answer is about -4999.307.

## Understand The Problem

- Each entry is a log, so the logs themselves must not be added: that would multiply the chances.
- `-inf` stands for the chance 0 and adds nothing.
- Every row needs its own shift, because rows can be thousands apart.

> **Note:** Models that work with words multiply hundreds of chances. They all stay in logs, and this sum is how a total is taken there.

## Coming Up With The Solution

### Example 1: a row with -2000 and -2001

The largest is -2000. Take it off: 0 and -1. The exps are 1 and 0.3679, their sum is 1.3679 and its log is 0.3133. Put -2000 back: -1999.6867.

**Why this example?** Both exp(-2000) and exp(-2001) would be 0 in a float, yet the answer comes out easily.

### Brute force

Decimal numbers with a huge range can really compute exp(-2000) and add. That is right, but it handles one number at a time and is very slow for a large table.

### Optimal

Adding c to every log multiplies each chance, and so the sum, by exp(c); the log of the sum grows by just c. So we may shift a row freely and shift the answer back. Choose the row's largest value and take it off: one term is exactly 1, the others are between 0 and 1. Terms that become 0 are too small to matter beside 1. If the largest value is `-inf`, shift by 0; the sum is 0 and its log is `-inf`, as asked.

## Writing The Solution

Read the input, call `log_total_chance`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · d) and the extra space is O(n · d).

Common mistake: Shifting a row of only `-inf` by its largest value. `-inf` minus `-inf` is `nan`.

**In logs you may move the whole row to a safe place, as long as you move the answer back.**

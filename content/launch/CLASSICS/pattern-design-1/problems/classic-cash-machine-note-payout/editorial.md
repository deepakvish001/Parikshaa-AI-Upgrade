## Problem

**Follow the machine's fixed rule for every request, and keep its stock right.**

```text
Input       Output
3 5         1 1 1
10 50 200   3 1 0
in 5 2 1    -1
out 260     1 0 0
out 80
out 30
out 10
```

The machine holds 5, 2 and 1 notes. It pays 260 and 80. For 30 it has only one 10 left, so it prints -1 and keeps that note, which pays the last request.

## Understand The Problem

- `in` adds notes and prints nothing.
- `out` prints one line: `m` counts, or `-1`.
- A refused request leaves every count as it was.

> **Note:** The rule is greedy and never goes back, so a refusal is possible even when another mix of notes would work.

## Coming Up With The Solution

### Example 1: a refusal, then a success

Take values 30 and 40 with 3 notes of 30 and 2 of 40. For 90, the machine takes two 40s, has 10 left, and refuses. For 100, it takes two 40s, has 20 left, and refuses too. For 110, it takes two 40s and one 30, leaving 0, so it pays.

**Why this example?** It shows that 90 is refused although three notes of 30 would make it.

### Brute force

Hand out one note at a time from a copy of the stock. An amount of billions in small notes needs billions of steps for one request.

### Optimal

For one value, the number of notes is the smaller of two numbers: the notes held, and the rest divided by the value. So one request needs only m steps. Put these numbers in a new list and reduce the rest as you go. If the rest is 0 at the end, subtract the list from the stock and print it. If not, throw the list away and print -1.

## Writing The Solution

Read the input, call `withdraw`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-cash-machine-note-payo-run]]

The time complexity is O(m) per request and the extra space is O(m).

Common mistake: reducing the stock inside the first loop. When the request is refused, those notes are already gone.

**First plan the whole change, then apply it only if it is complete.**

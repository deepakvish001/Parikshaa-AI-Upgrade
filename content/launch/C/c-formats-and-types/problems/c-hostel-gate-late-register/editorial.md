## Problem

**How do you read pairs of numbers when nobody says how many there are, and tell why the reading stopped?**

```text
Input   Output
12 15   entries=3 total=60 average=20.00 stop=end
7 40
31 5
```

The first three calls read `12 15`, `7 40` and `31 5`, and each returns 2. The fourth call finds nothing and returns `EOF`. The sum is 60 over 3 entries.

## Understand The Problem

- There is no `n`: the return value of `scanf` is the only sign that the input is over.
- An entry counts only when both of its numbers arrive.

> **Note:** after `scanf` fails on a word, the word is still waiting in the input, so asking again gives the same failure.

## Coming Up With The Solution

### Example 1: a register cut in the middle

Take `3 8 11 stop 2 2`. The first call stores 3 and 8 and returns 2. The second stores 11, then meets `stop`, which is not a number, and returns 1. So there is 1 entry with total 8, and the reason is `half`. The last two numbers are never reached.

**Why this example?** it shows that a return of 1 is neither success nor the end of the input.

### Brute force

You could read every item as a string and test its characters. That works, but it repeats what `scanf` already does and reports.

### Optimal

Call `scanf("%d %d", &room, &minutes)` in the loop condition and keep the result in `got`. Only when `got` is 2, count the entry and add the minutes. After the loop, `EOF` means the input ended cleanly, 1 means a room without minutes, and 0 means a word where a room should be. Use `long long` for the sum, because many large values pass the limit of `int`.

## Writing The Solution

Read the input, call `read_register`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(t) and the extra space is O(1).

Common mistake: writing `while (scanf(...) != EOF)`. On a word `scanf` returns 0 again and again, and the loop never ends.

**Always compare the result of `scanf` with the number of values you asked for.**

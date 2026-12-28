## Problem

**Run the rounds, making missed loans heavier each time, and let the rules vote with their voices.**

```text
Input        Output
1            0.549306144 0.804718956
4 2          0.400000000 1.200000000 2.000000000 0.400000000
1 1 -1 -1    1 1 1 -1
1 -1 -1 -1
1 1 1 -1
```

Rule 1 misses only loan 2, so the error is 0.25 and the voice is half of log 3. Rule 2 misses loan 3, which weighs 1/6 by then, so its voice is half of log 5.

## Understand The Problem

- The error is a sum of weights, not a count of loans.
- A negative voice is allowed: a rule that is mostly wrong is useful when turned around.
- The weights are printed times `n`, so 1 means an average loan.

> **Note:** After each update the loans that the rule missed hold exactly half of all the weight (unless the error was limited). It is a good check of your code.

## Coming Up With The Solution

### Example 1: five loans

Five loans weigh 0.2 each. The rule misses one: error 0.2, voice half of log 4, which is 0.693. The missed loan becomes 0.2 times 2 = 0.4, the others 0.2 / 2 = 0.1 each. The sum is 0.8, so they end at 0.5 and 0.125.

**Why this example?** The numbers are easy, and the missed loan ends with one half, as the note says.

### Brute force

Visit each loan in each round with plain loops. The work is `n` times `T` either way, but every step runs in slow Python.

### Optimal

Multiply the answers by the truth once: the table then holds +1 for right and -1 for wrong. In a round, add the weights where it is -1, limit that error, take the log, multiply the weights by one exponential and divide by the sum. Keep the voices. At the end, voices times the table of answers gives all scores together.

## Writing The Solution

Read the input, call `loud_rounds`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n T) and the extra space is O(n T).

Common mistake: Judging each rule by its plain share of wrong loans. Then the louder loans change nothing, and a rule used twice gets the same voice twice, while its second voice should be zero.

**Weigh the misses, set the voice, update, divide by the sum, repeat.**

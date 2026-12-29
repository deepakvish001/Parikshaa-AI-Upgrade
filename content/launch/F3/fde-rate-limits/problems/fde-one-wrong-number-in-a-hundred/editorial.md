## Problem

**Tell everybody once with few calls, and name the numbers that stop a bulk call.**

```text
Input
1
{"size": 2, "numbers": ["9000000001", "9000000002", "9000000003", "9000000004"], "wrong": ["9000000003"]}

Output
{"not_told": 0, "told": 3, "told_again": 0, "wrong": ["9000000003"]}
```

The pair with the wrong number is refused and sent again one by one. Three people are told, one number is reported.

## Understand The Problem

- `422` for a list of one number is the only proof that this number is wrong.
- `200` closes a batch. Nobody in it may be in a later call.
- Both halves of a refused batch can hold wrong numbers.

> **Note:** Some services answer a bulk call with one result for each entry. Then no halving is needed, but you must read each result.

## Coming Up With The Solution

### Example 1: eight people, the third number is wrong

The batch of 8 is refused. People 5 to 8 go through. People 1 to 4 are refused, 1 and 2 go through, 3 and 4 are refused, then 3 alone is refused and 4 goes through. That is 7 calls; one by one it would be 9.

**Why this example?** With 100 in a batch the same way needs about 15 calls and not 101.

### Brute force

One call for each person finds every wrong number, but 1000 people cost 1000 calls. The checking program instead looks into the hidden list.

### Optimal

Put all full batches into a list of work. Take one and send it. If it is refused and holds more than one number, put its two halves back. If it holds one, that number is wrong. A wrong number is met once at each size, and each refusal adds two calls.

## Writing The Solution

Read the input, call `deliver`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n / size + w · log(size)) calls and the extra space is O(n).

Common mistake: Sending the whole batch again after the wrong number was found. Those who were in an accepted half get the text twice.

**Go bulk while all is well, and pay for single calls only around the trouble.**

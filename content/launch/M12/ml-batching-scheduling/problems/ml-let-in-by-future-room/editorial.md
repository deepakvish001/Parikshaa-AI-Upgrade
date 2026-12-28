## Problem

**Find how many requests from the front of the queue can enter without the memory passing the limit in any future step.**

```text
Input    Output
2        1 12 2
1 3 14   0 0 0
5 2
3 4
2 6
4 1
0 1 5
3 3
```

The first waiting request makes a peak of 12 in step 2; the second would make 16, above 14, so one enters.

## Understand The Problem

- A request holds its memory during its last step too.
- The limit itself is allowed.
- The queue is strict: the first one that does not fit stops everybody behind it.

> **Note:** A real server does not know how long an answer will be. It uses the largest allowed length, or a guess, in place of `need`.

## Coming Up With The Solution

### Example 1: two running requests

One holds 2 and has 5 left, the other holds 6 and has 1 left. Step 1: 3 + 7 = 10. Step 5: only the first, 2 + 5 = 7. The peak is 10, and steps 2 to 4 lie below step 5.

**Why this example?** It shows that only the steps with an ending matter.

### Brute force

Let requests in one at a time and add up every future step. With 60,000 requests and 100,000 steps that never ends.

### Optimal

While nobody leaves, the memory only grows, so the peak is in a step where somebody ends. Sort by tokens left, falling. When the j-th ends, the first j are inside and hold their running sum plus j times that step. The largest of these is the peak. One more request never makes any step smaller, so halve the number of entries until the last fitting one is found.

## Writing The Solution

Read the input, call `let_in`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((k + q) log² (k + q)) and the extra space is O(k + q).

Common mistake: Adding up the final sizes of all requests. Short ones are long gone when the long ones get big, and the server stays half empty.

**The memory peaks when somebody is about to leave, so check only the endings.**

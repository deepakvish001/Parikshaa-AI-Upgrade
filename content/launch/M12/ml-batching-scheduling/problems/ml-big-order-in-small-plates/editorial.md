## Problem

**Fill every step with answers first and prompt pieces after, and report the first-token times and the longest wait between two tokens.**

```text
Input      Output
2          13 41
2 4 10 1   14
0 3 3      17
5 6 2      0
1 2 1 2
4 5 1
```

The second prompt has 6 tokens, but one place of 4 goes to the first answer, so it is read as 3 and 3 and its first token comes at 41 ms.

## Understand The Problem

- Answers are never refused, even above the budget.
- The first token comes with the last piece of the prompt.
- A step only lasts as long as its real work.

> **Note:** A small budget makes short gaps but more steps, and every step pays the fixed `a`. Real servers tune the budget for this balance.

## Coming Up With The Solution

### Example 1: two requests, budget 3, a = 1, c = 1

The first has 1 token to read and 3 to write, the second 5 to read and 1 to write. Step 1 reads 1 + 2: 4 ms. Step 2 has 1 answer and 2 prompt tokens: 4 ms. Step 3 has 1 answer and 1 prompt token: 3 ms. First tokens at 4 and 11, longest gap 4.

**Why this example?** It shows how the rest of the budget moves on to the next prompt.

### Brute force

Visit every request in every step. With 20,000 requests and up to 600,000 steps that is billions of visits.

### Optimal

Prompts are read strictly in order, so one pointer is enough. A request whose prompt ends in step k gets its last token in step k + need − 1. Count the endings by step, and the number of answers is always known. An answering request is in every step, so each step with an answer is itself a gap.

## Writing The Solution

Read the input, call `small_plates`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + steps) and the extra space is O(n + steps).

Common mistake: Forgetting to take the answers off the budget. The steps then grow longer just when many people are waiting.

**Give everybody waiting for a word one token first, and feed the long prompt with what is left.**

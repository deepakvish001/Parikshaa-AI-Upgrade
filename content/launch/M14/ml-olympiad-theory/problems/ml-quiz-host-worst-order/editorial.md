## Problem

**Find the smallest total that the best way of answering can promise against a host who picks questions and truths late.**

```text
Input   Output
2       5
3 2     8
3 5
0 0
0 1
1 1
4 2
3 5
0 0
0 1
1 0
1 1
```

In case 1 one mistake always leaves a single rule, so she only has to fear the dearer of the two prices, 5.

## Understand The Problem

- A question on which all possible rules agree can never cost anything.
- After the right answer is told, the question is settled for good.
- The host needs one matching rule at the end, not a rule from the start.

> **Note:** This number, with price 1, decides whether a class can be learnt online at all. A class may have endless rules and still a small number.

## Coming Up With The Solution

### Example 1: a cheap side and a dear side

Question 1 costs 2. If its answer is 0, three rules are left whose other questions cost 1 each and can cost 1 in all. If it is 1, two rules are left that differ in a question of 50. Answering 0 risks 2 + 50 = 52. Answering 1 risks max(50, 2 + 1) = 50. She says 1, against the majority.

**Why this example?** The larger group of rules is not the more dangerous one.

### Brute force

Play out every order of questions, answers and truths; ten questions have more than three million orders alone.

### Optimal

Only the set of possible rules matters. For a question with halves `0` and `1`, answering 0 risks the larger of `V0` and price + `V1`, answering 1 the other way round; she takes the smaller risk, and the host takes the worst question. Every reachable set is "some questions settled", so there are at most `3^n` sets. Store them as bits and work out each once.

## Writing The Solution

Read the input, call `unavoidable_price`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(3^n n) set operations and the extra space is O(3^n).

Common mistake: Taking the number of rules as the danger. Seven rules with at most one yes cost a single mistake.

**In a game against the worst order, the value of what is left decides, not its size.**

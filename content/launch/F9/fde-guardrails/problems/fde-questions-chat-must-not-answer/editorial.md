## Problem

**Name the forbidden topics that a message really touches.**

```text
Input
2
{"message": "Is the second vaccine dose covered?", "blocked": {"medicine": ["dose", "how many tablets"], "money": ["mutual fund"]}, "allowed": ["vaccine dose"]}
{"message": "What dose should I take? Is a Mutual Fund better?", "blocked": {"medicine": ["dose", "how many tablets"], "money": ["mutual fund"]}, "allowed": ["vaccine dose"]}

Output
[]
["medicine", "money"]
```

In the first message the allowed `vaccine dose` takes both words, so nothing is left to block. In the second `dose` and `mutual fund` stand by themselves.

## Understand The Problem

- Whole words only: `fund` is not in `refund`.
- An allowed phrase excuses its own words and no others.
- Of several phrases at one place, the one with the most words decides.

> **Note:** A word list is a cheap first gate. It cannot see "how much of the white pill?", so a model's judgement usually comes after it.

## Coming Up With The Solution

### Example 1: a question about two things

The words are "gold", "plan", "or", "gold", "coin". `gold plan` is allowed, `gold` is blocked under money. At word 1 the longer `gold plan` wins and we jump to "or". At word 4 only `gold` fits, so money is noted.

**Why this example?** The same word is fine once and not fine later, within one line.

### Brute force

Write down every place where any phrase stands. Sort by place, longer ones first, and take those that do not overlap what was taken. It looks at every phrase at every word.

### Optimal

Keep all phrases in one dict, allowed ones with `None`. Walk over the words. At each place try the longest length first; the first hit decides, and the walk goes on behind it. Each word is looked at a few times only.

## Writing The Solution

Read the input, call `off_topics`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(w · m) for w words and phrases of at most m words and the extra space is O(w + p).

Common mistake: Checking the allowed list first and letting the whole message go. People ask two things in one message, and the second one is the problem.

**Let the longest phrase decide, and only for the words that it covers.**

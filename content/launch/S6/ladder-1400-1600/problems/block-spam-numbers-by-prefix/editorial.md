## Problem

**Block all spam numbers with the fewest prefix rules of at least m digits, without touching customers.**

```text
Input   Output
4 2 2   2
9812
9845
7700
9812
9900
7012
```

98 covers two spam numbers and 77 covers the third, so 2 rules are enough and 1 is not.

## Understand The Problem

- A rule must be at least `m` digits long.
- A rule is unsafe if some customer number starts with it.
- A spam number shorter than `m` can never be blocked, so the answer is `-1`.

> **Note:** A shorter safe rule blocks everything a longer one from the same number blocks, and maybe more.

## Coming Up With The Solution

### Example 1: two spam numbers split by a customer

With m = 1, spam 34 and 35 and customer 30: the start 3 is taken by the customer. So 34 needs rule 34 and 35 needs rule 35, which is 2 rules.

**Why this example?** One customer can force the rules to be longer, and then they stop being shared.

### Brute force

Try groups of possible rules from size 1 upwards until one blocks all spam. The number of groups explodes, so it only works on tiny lists.

### Optimal

Store every start of every customer number. For each spam number try lengths `m`, `m + 1` and so on until the start is not stored. That is its best rule. Two different best rules can never sit inside each other, because the shorter one would have been found first. So count the different ones. A trie does the same job.

## Writing The Solution

Read the input, call `fewestRules`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:block-spam-numbers-by-prefix-run]]

The time complexity is O(total digits) and the extra space is O(total digits).

Common mistake: forgetting the minimum length, or counting one rule per spam number.

**The shortest safe prefix of each bad string is all you need.**

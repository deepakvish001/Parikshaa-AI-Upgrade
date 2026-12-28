## Problem

**For each team size give reviews to the payments where they save the most, and pass or block the rest.**

```text
Input                Output
1                    320.0000 1 3 0
4 3 200 30 90        230.0000 1 2 1
1000 6000 100 8000   210.0000 1 1 2
50 10 20 90
0 1 5
```

Without reviews the loss is 100 + 180 + 20 + 20 = 320. The best review saves 90, the next 20, and no third one saves anything.

## Understand The Problem

- A review competes with the better of pass and block, not with pass alone.
- A larger team never has to use all its reviews.
- A reviewed payment leaves the count of the action it had before.

> **Note:** The payment of 8000 rupees at 90 percent looks the most frightening, yet nobody should look at it: blocking costs only 20.

## Coming Up With The Solution

### Example 1: two payments, one reviewer

Anger 100, fee 10, share 100. Payment A: 5000 rupees at 90 percent. Pass costs 4500, block 10, review 10: it saves 0. Payment B: 120 rupees at 50 percent. Pass costs 60, block 50, review 10: it saves 40. The reviewer gets B, and the total loss is 10 + 10 = 20.

**Why this example?** The big amount at a high risk is easy to decide; the doubtful one needs a person.

### Brute force

For each team size look for the best payment again and again. With 50,000 payments and 20,000 team sizes that never ends.

### Optimal

Without a limit each payment decides alone. A review changes the loss of its own payment only, so the savings simply add up and the largest ones come first. The set for a team of 2 contains the set for a team of 1, so one stable sort is enough. Running sums of the savings and of the formerly blocked payments are read at `min(team, useful)`.

## Writing The Solution

Read the input, call `plan_for_teams`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n + q) and the extra space is O(n + q).

Common mistake: Ranking by $r \cdot a$. It sends the reviewer to sure frauds, which a block stops for almost nothing.

**Spend people where the machine's best choice is still expensive.**

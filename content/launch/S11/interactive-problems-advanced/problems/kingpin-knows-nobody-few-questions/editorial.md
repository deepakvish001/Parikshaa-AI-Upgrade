## Problem

**Find the member everyone knows and who knows nobody, within the question limit.**

```text
Input   Output
4 4     3
1 3
2 3
4 3
1 2
```

Members 1, 2 and 4 know member 3 and member 3 knows none of them, so the answer is 3.

## Understand The Problem

- `ask(a, b)` is one way: it says whether `a` knows `b`.
- At most one kingpin can exist, because two kingpins would have to know and not know each other.
- The limit is smaller than `3 * (n - 1)`, so asking every check again is not allowed.

> **Note:** A wrong name is as bad as a missing one, so the last check is needed.

## Coming Up With The Solution

### Example 1: eight members in a cup

With 8 members, 4 questions leave 4, then 2 leave 2, then 1 leaves the survivor. The survivor played 3 matches. The check needs 14 answers, and 3 are already known, so only 11 more are asked. The total is 7 + 11 = 18.

**Why this example?** The number 8 shows clearly that the survivor plays one match in every round.

### Brute force

Ask about every ordered pair and look for a member with no outgoing and n - 1 incoming answers. That is n(n - 1) questions, billions for 50000 members.

### Optimal

If `a` knows `b`, then `a` is not the kingpin; otherwise `b` is not. So n - 1 questions leave one survivor. Keep the members in a queue: take two from the front and put the survivor at the back. This is a balanced cup, so the survivor has played at least floor(log2 n) matches. Then check the survivor against everyone, and skip the one direction each match already answered.

## Writing The Solution

Read the input, call `findKingpin`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:kingpin-knows-nobody-few-quest-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: keeping one running candidate. It can change many times and the final candidate may have played only once, so only one answer is saved.

**Order your eliminations so that the winner has already answered many of your later questions.**

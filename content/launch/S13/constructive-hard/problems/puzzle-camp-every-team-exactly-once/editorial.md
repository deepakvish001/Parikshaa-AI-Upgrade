## Problem

**Split all teams of `k` children into full days, with the first day given.**

```text
Input   Output
4 2     2
1 3     1 2 3 4
2 4     1 4 2 3
```

Four children have 6 pairs, so 3 days. The first day takes 1-3 and 2-4, and only two ways to split four children into pairs are left.

## Understand The Problem

- Every child is in `C(n-1, k-1)` teams, so this is the number of days.
- Any perfect plan will do: rename its first day to the given one.

> **Note:** For `k = 2` a circle works. For larger `k` no simple turning pattern is known for all `n`.

## Coming Up With The Solution

### Example 1: child 3 with n = 4, k = 2

After two children, one day has the half teams {1 2} and {}, and two days have {1} and {2}. Child 3 must join {} once, {1} once and {2} once. The first day takes {}, the others take {1} and {2}.

**Why this example?** The two equal days must choose differently, and the counts force this.

### Brute force

Fill day after day. The last days get stuck, and stepping back takes for ever.

### Optimal

Build all days at once. After `c` children a half team `S` must stand on `C(n-c, k-|S|)` places: once for each way to fill it. The next child must join it on `C(n-c-1, k-|S|-1)` days. Let each day give the child in parts, `(k-|S|) / (n-c)` to each half team. The parts of a day add up to 1, and those of `S` add up to the needed count. So a flow with fractions exists. All capacities are whole, so a whole flow exists too. Find it as a matching between days and half teams.

## Writing The Solution

Read the input, call `campPlan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:puzzle-camp-every-team-exactly-run]]

The time complexity is O(n · E · sqrt(D)) or less for the matchings, D days and E = D · n / k teams and the extra space is O(D · n).

Common mistake: choosing for each day alone without changing old choices. Then some day finds no open half team.

**If fractions satisfy every count, whole numbers do too: let a flow find them.**

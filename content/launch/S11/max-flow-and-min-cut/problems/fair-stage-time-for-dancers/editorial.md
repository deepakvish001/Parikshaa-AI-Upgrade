## Problem

**Find every dancer's share in the plan that makes the smallest shares as large as possible.**

```text
Input   Output
3 2     4 1
4 12    6 1
10      6 1
01
01
```

Dancer 1 is stuck with 4 minutes. The 12 minutes of the other slot go half to dancer 2 and half to dancer 3.

## Understand The Problem

- A plan is a flow from dancers to slots, but the shares are not known in advance.
- A set of dancers can never get more together than the minutes of the slots they can use.
- Shares can be fractions, so the capacities are scaled by the number of dancers.

> **Note:** Raising the smallest share once is not enough: the dancers above it must be made fair among themselves too.

## Coming Up With The Solution

### Example 1: three levels

Slots have 2, 10 and 30 minutes. Dancer A uses the first, B the first two, C all three. All together have 42 minutes, an average of 14, but A can only get 2. After A leaves with slot 1, B gets 10 and C gets 30.

**Why this example?** Each step removes dancers who cannot be helped, and the next average is larger.

### Brute force

Try every set of dancers for the smallest minutes per dancer. It is right, but 2^50 sets are impossible.

### Optimal

Let a group have `n` dancers and `T` usable minutes. Give the source arc of each dancer `T`, dancer to slot no limit, and slot to sink `n` times its minutes. A flow of `n·T` means everybody gets `T / n`. Otherwise the dancers on the source side of the cut have fewer than `T / n` each on average. In the fair plan their slots belong to them alone, so solve them with those slots, and the other dancers with the other slots. Every split makes two smaller groups, so at most about `2k` flows run.

## Writing The Solution

Read the input, call `fairShares`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fair-stage-time-for-dancers-run]]

The time complexity is O(k · max flow) and the extra space is O((k + m)²).

Common mistake: finding the poorest group and then giving all others the same average. They can have levels of their own.

**When a target cannot be met, the min cut tells you who cannot meet it: split there and repeat.**

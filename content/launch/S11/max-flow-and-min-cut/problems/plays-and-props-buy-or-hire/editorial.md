## Problem

**Choose plays, and for every needed prop buy or hire, so that the profit is largest.**

```text
Input    Output
3 2 4    8
10 8 3
9 20
1 1 6
2 1 6
2 2 1
3 2 5
```

Plays 1 and 2 pay 18. Buying prop 1 costs 9, which beats two hires of 6. Prop 2 is hired once for 1, far cheaper than 20. Play 3 pays less than its hire, so it is left out.

## Understand The Problem

- A bought prop serves all accepted plays.
- Hire is paid once for each play that uses the prop.
- Accepting nothing gives profit 0.

> **Note:** Totals pass 32 bits.

## Coming Up With The Solution

### Example 1: plays that pay off only together

Three plays pay 4 each and all need one throne that costs 9, with hire 100. One play earns 4 - 9, two earn 8 - 9, and three earn 12 - 9 = 3. So the answer is 3.

**Why this example?** No play is worth taking alone, so choosing plays one at a time finds nothing.

### Brute force

Try every set of plays and pay each prop the cheaper way. That is 2^150 sets.

### Optimal

Count the loss against all fees. Each play is either accepted or gives up its fee. Each prop is either bought or not. A need of an accepted play with an unbought prop costs its hire. That is a cut: source to play has capacity fee, play to prop has capacity hire, and prop to sink has capacity price. A play on the source side is accepted, a prop on the source side is bought. The smallest cut is the smallest loss, so the profit is the sum of fees minus the maximum flow.

## Writing The Solution

Read the input, call `bestProfit`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:plays-and-props-buy-or-hire-run]]

The time complexity is O(max flow on n + m nodes and n + m + k edges) and the extra space is O(n + m + k).

Common mistake: deciding about props first and plays later. The two choices depend on each other.

**When a requirement can be skipped for a price, give its edge that price instead of infinity.**

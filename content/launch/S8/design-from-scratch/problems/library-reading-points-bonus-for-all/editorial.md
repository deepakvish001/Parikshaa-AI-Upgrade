## Problem

**Keep points of members with joining, leaving and bonuses for all current members.**

```text
Input       Output
8           15
join 4 10   7
join 9 3    8
bonus 5     -1
get 4
join 2 7
get 2
leave 9
get 9
```

Members 4 and 9 are there for the bonus of 5, so 4 has 15 and 9 leaves with 8. Member 2 joins later and still has 7.

## Understand The Problem

- A bonus reaches only those who are members then.
- Joining again replaces the old points.
- Points can grow to about 10^14.

> **Note:** Ask who a "for everyone" update applies to: today's members, or also future ones.

## Coming Up With The Solution

### Example 1: one early and one late member

Total of bonuses is 0. A joins with 20, stored 20. Bonus 6: total 6. B joins with 20, stored 20 - 6 = 14. Bonus 1: total 7. A has 20 + 7 = 27, and B has 14 + 7 = 21.

**Why this example?** Both joined with the same points but hold different totals, only because of when they joined.

### Brute force

Add every bonus to every member. With 50000 members and 50000 bonuses that is 2.5 billion additions.

### Optimal

Never touch the entries on a bonus. Keep `given`, the sum of all bonuses. Store for each member its points minus `given` at the time of joining. The real points are then the stored number plus `given`. Leaving returns that and removes the entry.

## Writing The Solution

Make one `PointsBook`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

[[visual:library-reading-points-bonus-f-run]]

The time complexity is O(1) for each operation and the extra space is O(q).

Common mistake: storing the joining points unchanged, so newcomers collect old bonuses.

**One shared change can live in one variable.**

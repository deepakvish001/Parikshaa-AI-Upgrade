## Problem

**Seat the most people on two lawns with whole families, and among those plans the fewest families.**

```text
Input       Output
5 7 5       12 3
4 3 5 2 2
```

Families of 4 and 3 fill the garden of 7, and the family of 5 fills the terrace.

## Understand The Problem

- Each family goes to the garden, the terrace or stays home.
- The two chair counts are separate limits.
- Ties are settled by fewer families.

> **Note:** Adding the two lawns together gives wrong answers.

## Coming Up With The Solution

### Example 1: a split that is not allowed

Take lawns of 4 and 4 and families 3, 3, 2. As one lawn of 8 the families 3, 3, 2 fit, but each lawn holds only one 3 and nothing else fits beside it. So the answer is 6 people.

**Why this example?** It shows why two separate limits must be tracked.

### Brute force

Try all 3^n ways to place the families. With 100 families that is beyond reach.

### Optimal

Let `fam[a][b]` be the fewest families that fill exactly a chairs on the garden and b on the terrace, with a large value if impossible. Start with `fam[0][0] = 0`. For each family of size x, visit a and b from large to small and improve `fam[a][b]` from `fam[a - x][b] + 1` or `fam[a][b - x] + 1`. Going downwards keeps the family from being used twice. At the end, among reachable pairs take the largest a + b, then the smallest count. The work is n times A times B, about two million.

## Writing The Solution

Read the input, call `seatGuests`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:reception-two-lawns-families-run]]

The time complexity is O(n · A · B) and the extra space is O(A · B).

Common mistake: going upwards, which seats one family many times.

**Two limits mean two numbers in the state.**

## Problem

**Count the different plates a student can make, modulo `1000000007`.**

```text
Input     Output
2         14
2 2 3
3 1 4 2
```

The first type gives 2 × 3 = 6 plates and the second gives 1 × 4 × 2 = 8. A plate belongs to one type only, so the answer is 14.

## Understand The Problem

- Each line is one thali type, and each number in it is one section.
- One plate takes one type and then one dish from every section of that type.
- A section with 0 dishes means that type gives no plate.

> **Note:** Two types with the same numbers are still two types, so both are counted.

## Coming Up With The Solution

### Example 1: two small types

Take a type with sections 3 and 2, and a type with one section of 4. In the first type each of the 3 dals can go with each of the 2 sabzis, so 6 plates. The second gives 4 plates. Together 10.

**Why this example?** It shows both rules side by side: multiply inside a type, add between types.

### Brute force

Make every plate one by one and count them. A type with 17 sections of 1000 dishes has far more plates than any computer can list.

### Optimal

If one choice has `a` options and the next has `b` options for each of them, there are `a × b` pairs. This is the product rule, and it repeats over all sections. Plates of different types are never the same, so their counts simply add. This is the sum rule. Because the remainder of a product or a sum can be taken at every step, keep both values below `1000000007`.

## Writing The Solution

Read the input, call `countPlates`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-mess-thali-plate-count-run]]

The time complexity is O(S), S is the total number of sections and the extra space is O(1) extra.

Common mistake: adding the counts inside a type, or forgetting the remainder until the end.

**"This and then that" multiplies, "this or that" adds.**

## Problem

**Plan a full round robin with a fixed first round and the fewest colour repeats.**

```text
Input   Output
4       2
4 1     4 1 2 3
2 3     2 4 3 1
        4 3 1 2
```

Four children need at least 4 - 2 = 2 repeats, and the printed plan has 2.

## Understand The Problem

- A colour repeat is counted for a child between two rounds in a row.
- Round one is given: both its pairs and its colours.
- Any best plan is fine.

> **Note:** A child without a repeat has a colour row that only depends on its first colour.

## Coming Up With The Solution

### Example 1: six children in a circle

Put places 0 to 4 on a circle and place 5 in the middle. Round 0 has 5-0, 1-4, 3-2, white first. Round 1 has 1-5, 2-0, 4-3. Place 1 has white twice and place 0 has black twice: 2 repeats. The other four places changed colour.

**Why this example?** It shows that a place on the circle changes sides, and the parity rule makes nearly all colours alternate.

### Brute force

Try every opponent and colour with a growing limit on repeats. It is hopeless beyond about 8 children.

### Optimal

Two children with no repeat and the same first colour have equal colours in every round, so they can never meet. So at most two children have no repeat, and the total is at least `n - 2`. In round `r` play the middle against place `r`, and `r + t` against `r - t`. As `r` grows, a place's distance `t` changes by one, so colours by the parity of `t` alternate. Each place other than the middle repeats at most once, and one place never does. That gives `n - 2`. Last, name the places so that round 0 is the notice board.

## Writing The Solution

Read the input, call `planCamp`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:chess-camp-fewest-colour-repea-run]]

The time complexity is O(n^2) and the extra space is O(n^2).

Common mistake: giving white to `r + t` in every game. A child then keeps one colour for many rounds.

**First prove how small the total can be, then look for a schedule in which almost everything alternates.**

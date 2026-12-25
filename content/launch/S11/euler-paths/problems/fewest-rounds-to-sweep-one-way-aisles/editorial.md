## Problem

**Cover every one-way aisle exactly once with as few walks as possible, and print the walks.**

```text
Input   Output
4 3     2
1 2     1 3
2 3     2 1 2
2 4
```

In the first sample two doors have one more leaving aisle than entering, so two rounds must start there.

## Understand The Problem

- A round that only passes a door uses one entering and one leaving aisle.
- So a door with d more leaving than entering aisles must be the start of at least d rounds.
- A part where all doors balance still needs one round.

> **Note:** Parts of the theatre are counted on their own, and doors without aisles are ignored.

## Coming Up With The Solution

### Example 1: one extra pair and a loop

Take aisles 1 to 2, 2 to 3, 3 to 2. Door 1 has one extra leaving aisle and door 2 one extra entering. A pretend aisle from 2 to 1 balances them. The circuit 1, 2, 3, 2, 1 is cut at the pretend aisle and gives one round with all three aisles.

**Why this example?** A walk that goes straight back would miss the loop, but the circuit includes it.

### Brute force

Try every order of the aisles and count how often the walk has to restart. With m aisles this is exponential.

### Optimal

For each joined part, add up the extra leaving aisles over its doors. That sum is a lower bound on the rounds, and a part with sum 0 still needs one. Reach it by adding that many pretend aisles from doors with extra entering to doors with extra leaving, inside the same part. Now every door balances and the part is connected, so an Euler circuit exists. Find it with a stack and a pointer into each door's list. Cutting the circuit at the pretend aisles leaves exactly the rounds, and no two pretend aisles are next to each other, so no round is empty.

## Writing The Solution

Read the input, call `sweepRounds`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fewest-rounds-to-sweep-one-way-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: walking greedily and starting a new round whenever stuck, which leaves loops as extra rounds.

**Balance with pretend edges, walk one circuit, then cut.**

## Problem

**Choose the battery age that splits the scooters into the two least mixed groups, with rules for ties and small groups.**

```text
Input                                Output
2                                    15.000000 0.250000
6 2 1                                -1.000000 0.500000
12.00 30.00 6.00 24.00 18.00 30.00
0 1 0 1 1 0
4 2 2
5.00 5.00 5.00 9.00
0 0 1 1
```

Cut 15 has a pure left group of two and a right group of four with one odd scooter, so the score is 4/6 of 0.375.

## Understand The Problem

- Equal ages always stay together, so there is no cut between them.
- Each mix counts by the size of its group.
- A cut may be returned even when it does not lower the mix.

> **Note:** A tree runs this search for every column at every node. This is why the sorting and the running counts matter so much for its speed.

## Coming Up With The Solution

### Example 1: five scooters

Ages 1, 2, 3, 4, 5 with faults 0, 0, 1, 1, 0. The left counts of fault 0 are 1, 2, 2, 2 and of fault 1 are 0, 0, 1, 2. At cut 2.5 the left group is pure and the right one has counts 1 and 2, a mix of 4/9; the score is 3/5 of it, 0.267. The other cuts score 0.4, 0.467 and 0.4. The answer is 2.5.

**Why this example?** The last scooter spoils the right group, so no cut is perfect and the scores must be compared.

### Brute force

For every cut, count both groups again. With 50,000 different ages that is 2.5 billion looks at a scooter.

### Optimal

Sort by age. A table of ones, one column for each fault, becomes the left counts of all places by one running sum down the rows. Total minus left gives the right counts. The mixes and scores follow for all places at once. Put infinity where the age does not change or a group is too small, find the smallest score, and take the first place within 1e-9 of it.

## Writing The Solution

Read the input, call `best_cut`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n + n k) and the extra space is O(n k).

Common mistake: Forgetting to weigh by size. Then a single odd scooter at the end wins with a pure group of one, and the big group stays as mixed as before.

**Sort once, let the counts run, and judge only the places where a question can really cut.**

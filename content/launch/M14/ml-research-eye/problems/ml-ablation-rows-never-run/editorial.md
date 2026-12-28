## Problem

**Say which effects a partly run ablation table fixes, which ones it mixes up, and how few more runs free a named effect.**

```text
Input                 Output
2                     2
2 2 1 2               0 1 1 1
00 11                 2
3 5 1 0               2
111 011 101 110 000   0 1 1 1 1 1 1
                      1
```

With only the bare and the full model, any split of the gain between two parts and their pair fits. The table fixes the base and the sum of the other three, so 4 effects minus 2 facts leaves 2 blind changes.

## Understand The Problem

- A run with all other parts off is not the only way to a part's effect; sums and differences of other runs count too.
- Free means that no blind change touches the effect, however large the rest of the table is.
- Only the number of extra runs is asked.

> **Note:** Leave-one-out tables never show a part alone: they show the part and its pairs with all the others.

## Coming Up With The Solution

### Example 1: leave one out with three parts

Runs 111, 011, 101, 110 and 000. Adding 1 to part 1, taking 1 from part 2 and changing pair (1,3) by −1 and pair (2,3) by +1 leaves all five scores alone. A second blind change does the same with parts 1 and 3. So 2 are independent, and only the base is free. The run 100 shows base plus part 1, so one run frees part 1.

**Why this example?** All parts were removed once, and still no single effect is known.

### Brute force

Try all sets of effects for the groups and all sets of extra runs. With 8 parts there are 256 settings and over two million triples, each with its own elimination.

### Optimal

Reduce the table exactly. A pivot column with zeros in all other columns is free; otherwise it is joined with each column where its row is not zero, and this gives the groups. For extra runs, take the table's rows out of the target and of every setting. One run is enough if a remainder is a multiple of the target's. Two are enough if two different remainders become multiples of each other once the target is taken out too: a set of scaled rows shows it at once. For three, take out each setting in turn and repeat the test. Four always suffice for a pair: both on, one on, the other on, none on.

## Writing The Solution

Read the input, call `fewest_extra`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(N^2 p) for N = 2^k settings and p effects and the extra space is O(N p).

Common mistake: Counting missing runs of the usual four-run comparison. Runs of other settings can stand in for them.

**Ask what the rows span, not which comparison you can see.**

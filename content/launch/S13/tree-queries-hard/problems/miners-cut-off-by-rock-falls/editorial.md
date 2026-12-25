## Problem

**Count the miners who can walk to cave v when whole routes get blocked and cleared.**

```text
Input       Output
6 7         6
1 1 2 2 3   2
3 4         2
1 4 3       5
3 2         1
3 3
2 2 3
3 6
3 4
```

The fall blocks 4-2, 2-1 and 1-3. So cave 2 keeps only cave 5, and cave 3 only cave 6. After 2-1 and 1-3 are cleared, only cave 4 is alone, and the other 5 are together.

## Understand The Problem

- A fall blocks every tunnel of the route; one clearing opens it, however often rocks fell.
- A cave with no open tunnel still has its own miner.
- `u = v` changes nothing.

> **Note:** One line can change 60000 tunnels, so tunnels cannot be touched one by one.

## Coming Up With The Solution

### Example 1: one chain with one side line

The chain is 1, 2, 3, and cave 4 hangs from 2 as a side line. The numbers are 1, 2, 1, because cave 2 also holds cave 4. Block 3 to 1: the numbers stay the same, only the chain is cut. The part of cave 2 has 2 miners. Now block 4-2 too: the number of cave 2 falls to 1.

**Why this example?** A long fall along a chain changes no number at all.

### Brute force

Mark every tunnel and search from cave v. That is up to 40000 times 60000 steps.

### Optimal

Cut the mine into heavy chains. Each cave keeps itself plus what its open side lines bring. On its way a route passes O(log n) side tunnels, so only so many numbers change; go on up to cave 1, because the chains above count these miners too. In a chain, keep the blocked stretches as sorted cuts. Each line adds at most two cuts for each piece, and a cut is removed once. For a meeting climb to the top of the part, then add the numbers of the open piece there.

## Writing The Solution

Read the input, call `minersTogether`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:miners-cut-off-by-rock-falls-run]]

The time complexity is O(n + q · log² n) and the extra space is O(n).

Common mistake: stopping at the highest cave of the route.

**Store at each node only what comes from the side, and a change along a chain costs nothing.**

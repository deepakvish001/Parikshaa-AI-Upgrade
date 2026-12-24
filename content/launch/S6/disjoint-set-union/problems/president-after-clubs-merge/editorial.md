## Problem

**Follow merges and elections and tell the president of a club when asked.**

```text
Input   Output
5 6     2
1 4 2   5
1 5 4
2 5
3 5
1 1 4
2 1
```

Students 4 and 2 have equal clubs, so 2 leads them. The club of 5 is smaller than that pair, so the president stays 2. The election makes it 5, and the single student 1 cannot change it.

## Understand The Problem

- The president follows the club size first and the roll number only on a tie.
- An election replaces the president at once.
- The numbers compared on a tie are the presidents, not the members named.

> **Note:** The president and the DSU leader are two different things.

## Coming Up With The Solution

### Example 1: an election flips a later tie

Clubs {1, 2} and {3, 4} have presidents 1 and 3. An election makes 2 president of the first. Merging the two equal clubs compares 2 with 3, so 2 leads. A different election could give a different result.

**Why this example?** The tie is decided by the current presidents, so earlier elections matter.

### Brute force

Keep a club label per student. On a merge count both clubs by scanning everyone, pick the president and relabel. That is order n work per merge.

### Optimal

Keep a disjoint set union with sizes, and a second array holding the president at every leader. On a merge of two different leaders, decide the winner by size and then by president number, hang the other leader below it and add the sizes. Because the winner is the bigger or equal club, this is also union by size. An election writes x at the leader of x.

## Writing The Solution

Read the input, call `presidents`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:president-after-clubs-merge-run]]

The time complexity is O(n + q · α(n)) and the extra space is O(n).

Common mistake: assuming the DSU leader is the president, which breaks after the first election.

**Store set facts beside the leader, not as the leader.**

## Problem

**After each merge notice, print the number of pairs of students who share a club.**

```text
Input   Output
5 4     1
1 2     2
3 4     6
2 4     6
3 1
```

The notices 1-2 and 3-4 each make one pair. The notice 2-4 joins two clubs of 2, so 4 new pairs appear and the total is 6. The notice 3-1 changes nothing.

## Understand The Problem

- A pair counts once, and only if both students are in the same club.
- Everyone starts alone, so the total starts at 0.
- With 100000 students the total can be about 2.4 billion.

> **Note:** Pairs that exist never disappear, because clubs never split.

## Coming Up With The Solution

### Example 1: a club of three meets a club of two

Suppose clubs of 3 and 2 exist, holding 3 pairs and 1 pair. After merging, the club of 5 holds 10 pairs. The new ones are 10 minus 4, which is 6, the same as 3 times 2.

**Why this example?** It shows that the product of the two sizes is all that needs adding, whatever happens inside the clubs.

### Brute force

After each notice, count the size of every club and add s times s minus 1 over 2. That is n work per notice.

### Optimal

Keep a disjoint set union with the club size at each leader, and one total. For a notice, find both leaders. If they are the same, print the total again. Otherwise every student of one club now pairs with every student of the other, so add the product of the sizes, then merge the smaller club under the bigger.

## Writing The Solution

Read the input, call `pairCounts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:pairs-who-can-now-meet-run]]

The time complexity is O(n + m · α(n)) and the extra space is O(n).

Common mistake: keeping the total or the product in a 32-bit integer.

**A merge of x and y creates x times y new pairs.**

## Problem

**Find the hut checked last, and the minute.**

```text
Input              Output
8                  1 2
1 2 3 4 5 -1 7 8
2
4 7
```

In sample 1 camps 4 and 7 start together. Minute 1 reaches huts 2, 8 and 3. Minute 2 reaches huts 1 and 5, so the last minute is 2, and the smaller number there wins.

## Understand The Problem

- A hut needs only its nearest camp.
- Teams move to the parent and to children.
- The answer is the largest of the nearest distances.

> **Note:** Adding more camps can only make the check earlier, never later.

## Coming Up With The Solution

### Example 1: two camps at the ends

Take a line of huts 1, 2, 3, 4, 5 with camps 1 and 5. At minute 1 huts 2 and 4 are checked. At minute 2 hut 3 is checked, from either side. So the answer is hut 3 at minute 2, while one camp alone would need 4 minutes.

**Why this example?** The two waves meet, and the hut where they meet is the last one.

### Brute force

For every hut, measure the way to every camp and keep the shortest. With thousands of camps and huts this is far beyond a billion steps on a long line.

### Optimal

Think of one extra start that touches all camps at once. So begin the queue with every camp at minute 0. Take huts from the front, and give each unreached neighbour one more minute. The first time a hut is reached comes from its nearest camp. Then pick the largest minute, and the smallest number among equals. O(n).

## Writing The Solution

Read the input, call `lastHut`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:camps-set-out-last-hut-reached-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: running the search once from the first camp and ignoring the others.

**Many starts are handled by one queue that holds them all.**

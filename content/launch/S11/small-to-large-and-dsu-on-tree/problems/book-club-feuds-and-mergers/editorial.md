## Problem

**Answer a stream of feud declarations and merge requests between clubs, accepting or rejecting each.**

```text
Input   Output
4 6     YYNYNN
1 1 2
2 2 3
2 3 1
2 3 4
2 4 1
1 4 2
```

In sample 1, the feud is declared between readers 1 and 2. Reader 3 joins reader 2, so the request of 3 and 1 is refused. Reader 4 then joins them and is refused for the same reason.

## Understand The Problem

- A feud belongs to two clubs, so every later member inherits it.
- A rejected event changes nothing.
- Declaring the same feud again is accepted and adds nothing new.

> **Note:** A club can never have a feud with itself, because two clubs at feud can never merge.

## Coming Up With The Solution

### Example 1: a feud that travels

Take 5 readers. Declare a feud between 1 and 5, then merge 5 with 4. The set of club 1 must now name the new root of 4 and 5. A later request between 1 and 4 then finds it with one lookup and is refused.

**Why this example?** It shows that both sides of a feud must be updated, not only the club that merged.

### Brute force

Store all feud pairs and test each one on every merge request. With about 25000 feuds and 25000 requests that is over 600 million tests.

### Optimal

Use a DSU. On every root keep the set of roots it has a feud with, so a request is one lookup and a refusal costs nothing more. To merge two clubs, give each club a weight: the number of accepted feud events its members took part in. Move the enemies of the lighter club `y` into the heavier club `x`: in each enemy's set remove `y` and add `x`, and add the enemy to the set of `x`. A set is never larger than its club's weight, and a club that is moved ends inside a club of at least twice its weight, so each feud is moved only about 16 times.

## Writing The Solution

Read the input, call `answerEvents`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:book-club-feuds-and-mergers-run]]

The time complexity is O(q log q · α(n)) and the extra space is O(n + q).

Common mistake: choosing which side to move by the number of readers. A small club can hold a very large enemy set.

**Store the relation between groups on the groups themselves, and merge the lighter list into the heavier one.**

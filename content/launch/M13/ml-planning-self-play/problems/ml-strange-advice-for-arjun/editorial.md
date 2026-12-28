## Problem

**Repair a tree search that plays out games inside a tree, so that each player chooses for his or her own good.**

```text
Input          Output
1              4 5
6 9 0.5        2 0.111111
-1 0 0 1 1 2
0 1 1 0 0 0
0 1 1 1 -1 0
```

Move 1 looks like a win only while place 4 is ignored. Once Divya is allowed to answer well, place 1 falls behind and place 2 is recommended.

## Understand The Problem

- The sums are kept from Arjun's side all the time.
- The one who chooses is the player at the present place, not the player of the child.
- A visit counts for both players, so the counts have no sign.

> **Note:** The fault hides well. The program runs, the counts add up, and against a weak rival it even wins.

## Coming Up With The Solution

### Example 1: one move, two answers

Arjun's move leads to Divya, who has the answers a (Arjun wins) and b (Divya wins). After one visit each the means are 1 and -1. The broken walk goes to a again and reports a sure win. The repaired walk reads -1 and 1 for Divya, goes to b, and the move gets worse with every play.

**Why this example?** Two answers are enough to see whether the program believes in a clever or in a kind rival.

### Brute force

Write down every play and count again from the list. It gives the right numbers and is useful as a check, but 20,000 plays need far too many passes over the list.

### Optimal

Keep `N` and `W` per place. In the walk, multiply the mean by 1 when `who` of the present place is Arjun and by -1 when it is Divya, then add the curiosity part. Going back stays as it was. At the end turn the average in the same way for the player at place `0`.

## Writing The Solution

Read the input, call `think`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(plays * depth * width) and the extra space is O(n).

Common mistake: Turning the sign at every step down. After a capture the same player moves twice, and from there on every sign is wrong.

**Before you compare two numbers, ask for whom the larger one is good.**

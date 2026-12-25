## Problem

**Give each crew slot A or B so that no loud shoot shares a minute with any other shoot.**

```text
Input         Output
3             YES
1 5 6 8 0     AAB
2 3 9 9 0
4 7 20 30 1
```

The loud crew's slot A runs from 4 to 7 and clashes with both slots of crew 1, so it takes B. Crews 1 and 2 are quiet and may overlap.

## Understand The Problem

- Ends are included: a slot ending at minute 5 clashes with one starting at 5.
- Quiet with quiet never clashes; any pair with a loud crew does.
- The two slots of one crew are opposite values of one boolean.

> **Note:** A clash of slots p and q is the rule "not both", which has two arrows: p to not q and q to not p.

## Coming Up With The Solution

### Example 1: three slots in a row

Sorted slots: a quiet one `[1,9]`, a loud one `[2,3]`, a quiet one `[4,5]`. The first looks forward only at loud slots and forbids `[2,3]`. The loud one looks forward at all slots, but `[4,5]` starts after it ends. The arrow from the loud slot back to the first is the reverse of the first one's arrow.

**Why this example?** It shows that looking forward is enough, even when the earlier slot is much longer.

### Brute force

Try all 2^n plans. Adding an edge for every clashing pair is better but can mean hundreds of millions of edges.

### Optimal

Sort the 2n slots by start. For slot p, every later slot that clashes starts no later than p ends, so these form one block. Build a segment tree over the sorted order whose nodes are new booleans meaning "something below is chosen": arrows go from child to parent. A second tree holds only loud slots. A loud slot forbids the nodes of its block in the first tree, a quiet slot in the second. Add the reverse of every arrow too. Strongly connected components then answer the 2-SAT in O(n log n) edges.

## Writing The Solution

Read the input, call `bookSlots`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:loud-and-quiet-shoot-slots-run]]

The time complexity is O(n log n) and the extra space is O(n log n).

Common mistake: adding tree arrows one way only, or letting quiet slots forbid nothing because loud ones "will handle it".

**Point forward, and let the contrapositive cover backward.**

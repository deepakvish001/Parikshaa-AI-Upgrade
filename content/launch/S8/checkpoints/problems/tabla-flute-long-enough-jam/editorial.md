## Problem

**Count the common free stretches of at least L minutes and add up their lengths.**

```text
Input     Output
2 3 10    2 35
0 60
100 130
40 65
70 80
115 200
```

Meera's first slot and Irfan's first slot share minutes 40 to 60. The second Irfan slot falls in Meera's busy gap. Her second slot shares 115 to 130 with his third. Both stretches reach 10 minutes.

## Understand The Problem

- A slot `s e` lasts `e - s` minutes.
- One person's slots never touch, so each common stretch comes from exactly one pair of slots.
- Only stretches of at least `L` minutes are counted and added.

> **Note:** Slots that only meet at one minute share zero minutes.

## Coming Up With The Solution

### Example 1: one long slot and two short ones

Meera is free 0 to 50. Irfan is free 5 to 12 and 30 to 34, and L is 5. The first pair shares 7 minutes, a jam. Irfan's slot ends first, so his index moves. The next pair shares 4 minutes, too short. The answer is 1 jam and 7 minutes.

**Why this example?** Meera's slot stays in play for two of Irfan's slots. Moving both indexes would lose the second one.

### Brute force

Compare every slot of one list with every slot of the other. With 30000 slots each that is 900 million comparisons.

### Optimal

Look at the two current slots. Their common part runs from the later start to the earlier end. If it is long enough, count it. The slot that ends first cannot meet any later slot of the other person, because those start even later. So drop it and keep the other. Every step drops one slot.

## Writing The Solution

Read the input, call `jamTime`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tabla-flute-long-enough-jam-run]]

The time complexity is O(n + m) and the extra space is O(1).

Common mistake: moving both indexes, or using `>` so that a stretch of exactly `L` minutes is lost.

**With two sorted lists, throw away whatever finishes first.**

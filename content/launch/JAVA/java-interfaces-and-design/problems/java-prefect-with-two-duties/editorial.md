## Problem

**Which class can ring the bell and also keep a register, for two separate prefects?**

```text
Input          Output
4 north hall   1
R 1            new 1
M 1 7          again 1
M 1 7          bell@north+register@hall 1 1
D 1
```

Prefect 1 rings for the first time, so `1` is printed. Roll `7` is new and then repeated, so the register holds one roll both times. The report shows the joined duty with gate `north` and room `hall`, one ring and one roll.

## Understand The Problem

- One object is seen through two types: `Ringer` and `Keeper`.
- The count of rings and the rolls belong to one prefect, not to the class.
- A roll marked again does not raise the number present.

> **Note:** a report does not count as a ring.

## Coming Up With The Solution

### Example 1: two prefects, one roll

Let prefect 2 ring twice; it answers `1` and then `2`. Now prefect 1 marks roll `8` and prefect 2 marks roll `8`. Both answer `new 1`, because each has a set of its own. The report of prefect 1 shows `0` rings, since only the other one rang.

**Why this example?** any shared field would show up at once in these answers.

### Brute force

Keep the rolls of each prefect in a list and search the list before adding. It is right, but every mark walks through the whole list.

### Optimal

A class may implement several interfaces, separated by commas, and must give a body for every method that has none. Here two interfaces offer a `default duty()`, and Java refuses to choose between them, so the class overrides it. Inside, `Ringer.super.duty()` and `Keeper.super.duty()` call the two versions, which know today's gate and room, so a fixed text cannot replace them. A `HashSet` answers the question of new or repeated through the result of `add`.

## Writing The Solution

Make one `Prefect`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(q).

Common mistake: making the set or the counter `static`, which silently gives both prefects the same register.

**One class can play many roles, and it settles the clashes between them itself.**

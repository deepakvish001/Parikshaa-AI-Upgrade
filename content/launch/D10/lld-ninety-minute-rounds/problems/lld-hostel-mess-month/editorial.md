## Problem

**Run menu, votes, leaves and bills so that a late change still gives the right bill.**

```text
Input               Output
13                  yes
mess 10 3           yes
dish dosa 40        yes
dish poha 30        yes
join asha full 0    yes
join ravi less 25   yes
menu 1 dosa         ok
vote asha 2 poha    poha
leave ravi 2 4      2
close 2             1
night               1:dosa:40 2:poha:30
night               30
sheet asha
bill ravi
```

Ravi is on leave on day 2, so he pays only for the dosa of day 1. A quarter off 40 leaves 30.

## Understand The Problem

- A day that has ended is a fact: day, dish and price never change again.
- A leave can still change, and with it the bill for past days.
- `Plan` turns a price into a cost. The mess never asks which plan it is.

> **Note:** Ask in a real round what happens to a leave that is cut short. That one answer decides the shape of the classes.

## Coming Up With The Solution

### Example 1: a leave that ends too soon

The least is 2. Meena takes leave from day 3 to day 6 and comes back on day 4. One day is left, so the leave is dropped. Day 3 cost 50 and now stands on her sheet.

**Why this example?** It changes the past, which is where a running total breaks.

### Brute force

Add to a total every night. It is quick, and right until a leave is cancelled. Then you need repair code that finds the skipped days and their old prices.

### Optimal

`Member` owns its first day and its leaves and answers one question, `eats(day)`. `Mess` owns the menu, the votes and the list of ended days. Plates, votes that count, sheet and bill all ask `eats`. Cutting a leave touches one list, and every answer follows by itself.

```text
  Mess ---------> days served: (day, dish, price)
   |  addDish, setMenu, vote, closeVote
   |  applyLeave, comeBack, endDay, sheet, bill
   | 1
   | 0..*                      «interface»
  Member ----------------------> Plan
   since, leaves               cost(price)
   eats(day), cutLeave(today)    ^   ^   ^
                                 |   |   |
                          the program's plans
```

## Writing The Solution

Make one `Mess`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(d · l) for a sheet and the extra space is O(d + s).

Common mistake: Saving only the dish of an ended day and looking up its price later. A new price then rewrites old bills. Copy the price into the record of the day.

**Store what happened, and work out what it means when you are asked.**

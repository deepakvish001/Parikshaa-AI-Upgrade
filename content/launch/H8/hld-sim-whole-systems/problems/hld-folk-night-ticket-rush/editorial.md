## Problem

**Find doors, hold time and payment slots that sell enough seats in time, with few people late and within the budget.**

```text
Input
2
{"seats": 100, "crowd": 300, "goal": 90, "late_max": 0, "by": 10, "form_min": 1, "quit_every": 5, "per_door": 10, "per_slot": 5, "down": [4, 2], "door_price": 20, "slot_price": 30, "budget": 130}
{"seats": 100, "crowd": 300, "goal": 90, "late_max": 0, "by": 10, "form_min": 1, "quit_every": 5, "per_door": 10, "per_slot": 5, "down": [4, 2], "door_price": 20, "slot_price": 30, "budget": 125}

Output
{"doors": 2, "hold": 5, "slots": 3}
sold:ok late:ok cost:ok
null
no design
```

a hold of 5 minutes carries the line over the break and still frees the quitters' seats.

## Understand The Problem

- The doors fill the seats, the slots empty the line, and the hold decides who loses a seat in between.
- During the bank's break the line does not move, but every hold keeps running.
- A seat of a quitter comes back only after the whole hold.

> **Note:** The judge does not compare your design with ours. It runs the same sale with yours.

## Coming Up With The Solution

### Example 1: the least hold over a break

Say the form takes 1 minute and the bank is down for 3. A person let in just before the break joins the line and waits all 3 minutes, plus the time for those in front. With 30 in front and 15 payments a minute that is 2 minutes more. A hold of 4 is too short here, while a hold of 15 locks the seats of quitters for a quarter of an hour.

**Why this example?** The hold must outlast the longest wait in the line, and that wait depends on the doors and the slots.

### Brute force

There are 40 × 20 × 40 designs, that is 32,000, and each runs up to 30 minutes of the sale.

### Optimal

The three numbers pull on each other in a way no formula shows, so let the simulator speak, but only for designs that have a chance. Count how many people must come in so that `goal` of them are not quitters; this gives the fewest doors. Count the minutes in which the bank is up; this gives the fewest slots. The budget cuts from the other side. For the pairs in between, try every hold above `form_min`.

## Writing The Solution

Read the input, call `plan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(pairs in the budget · hold · by · hold) and the extra space is O(by).

Common mistake: Taking the fewest doors and the fewest slots and stopping there. Each number is right alone, but together the slots stand partly idle before the break and cannot catch up later.

**A hold is a promise to one buyer paid for by the next, so make it as long as the line needs and no longer.**

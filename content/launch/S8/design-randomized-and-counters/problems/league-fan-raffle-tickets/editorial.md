## Problem

**Sell, refund and draw raffle tickets where one fan can hold many.**

```text
Input   Output
7       1
B 5     1
B 9     2
B 5     1
B 7     1
F 5     7
D 2     5
D 3
```

The row 5, 9, 5, 7 loses the ticket at place 2, the newer one of fan 5. Fan 7's ticket fills it. The draws then give 7 and 5.

## Understand The Problem

- `refund` cancels by buying order, not by place.
- After tickets move, the newest ticket of a fan can sit before an older one.
- Each ticket is one place, so more tickets mean a higher chance.

> **Note:** The rule for moving tickets fixes the row, so every draw has one answer.

## Coming Up With The Solution

### Example 1: a moved ticket

Fans 3, 4, 4 buy in this order, so the row is 3, 4, 4. Fan 3 refunds: the end ticket of fan 4 moves to place 0, and the row is 4, 4. His newest ticket is now at place 0. A refund by fan 4 removes place 0, the other ticket moves there, and the row is 4.

**Why this example?** It shows that the newest ticket is not the last place of the fan.

### Brute force

Keep a buying number on each ticket and scan the row at every refund. With 80000 calls this is billions of steps.

### Optimal

Give each fan a list of the places of his tickets, in buying order, so the newest is at its end. Each ticket in the row stores its owner and its index in that list. On refund pop the fan's last place p. Take the end ticket off the row. If p is still inside the row, put that ticket at p and set entry `depth` of its owner's list to p. No search is needed. A buy just appends to both.

## Writing The Solution

Make one `FanRaffle`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

[[visual:league-fan-raffle-tickets-run]]

The time complexity is O(1) average per call and the extra space is O(q).

Common mistake: cancelling any place of the fan, or forgetting to repair the moved ticket's entry.

**With duplicates, the moved item must know which entry pointed to it.**

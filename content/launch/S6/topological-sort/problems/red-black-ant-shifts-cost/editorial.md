## Problem

**Choose the colours of the shifts so that all rooms get dug at the lowest total price.**

```text
Input     Output
4 3 5 2   12
RBRB
1 2
2 3
4 3
```

Room 2 waits for room 1, and room 3 waits for rooms 2 and 4. Red, black, red costs 5 + 2 + 5 = 12. Starting with black needs one more shift.

## Understand The Problem

- A shift digs any number of rooms of its colour.
- A room can be dug once all rooms before it are dug, even in the same shift.
- `a` is the price of a red shift, `b` of a black one.

> **Note:** The cost can reach about 10^14, so use a 64-bit integer.

## Coming Up With The Solution

### Example 1: the first colour matters

Take rooms coloured `R`, `B`, `B` with rules `1 2` and `3 1`. Room 3 is black and must go first. Black, red, black digs 3, then 1, then 2. Starting with red would dig nothing in that first shift.

**Why this example?** A shift that digs nothing is never called, so starting with the other colour is the same plan. We must not charge for it.

### Brute force

Try all orders of single rooms and pay at every change of colour. This is possible only for about 20 rooms.

### Optimal

Inside a shift there is no reason to leave a ready room of that colour. So the plan is fixed by the first colour. Run the digging twice, with one ready list per colour: empty the list of the current colour, adding freed rooms to their own lists, then switch. Add the price only if the list was not empty. Print the cheaper total.

## Writing The Solution

Read the input, call `cheapestShifts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:red-black-ant-shifts-cost-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: always starting with red, or with the cheaper colour.

**When a batch may take everything available, only the colour of the first batch is a real choice.**

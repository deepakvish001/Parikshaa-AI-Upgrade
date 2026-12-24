## Problem

**Keep a points board and report the leader after every change.**

```text
Input     Output
6         7
A 7 50    7
A 3 50    3
A 7 -10   3
A 7 10    7
L 3       0
L 7
```

Rider 7 leads the first tie because 50 was reached earlier. A penalty hands the lead to 3, and when 7 climbs back to 50 its total is newer than that of 3.

## Understand The Problem

- A change of total also resets how old the total is.
- Totals may be negative, and a negative one can lead.
- Leaving forgets the total completely.

> **Note:** A max variable is not enough: the leader can lose points, and then someone else must be found quickly.

## Coming Up With The Solution

### Example 1: two riders and one penalty

Rider 4 gets 30, rider 6 gets 30: the leader is 4. Rider 4 loses 5, so 6 leads with 30. Rider 4 gets 5 again: both have 30, but 6 has held it longer, so 6 stays.

**Why this example?** The same totals as before give another leader, which shows that age belongs to the key.

### Brute force

Keep a map of totals and search all riders after every operation. With tens of thousands of riders this is billions of steps.

### Optimal

Order riders by (higher total, older change). In a tree set, remove the rider's old key and insert the new one. With a heap, push each new state and pop the top while it no longer matches the rider's latest change number.

## Writing The Solution

Make one `RiderBoard`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

[[visual:rider-board-who-leads-run]]

The time complexity is O(log q) for each operation on average and the extra space is O(q).

Common mistake: trusting a heap entry just because the rider is still on the board; the old, higher total then keeps leading.

**For a changing best value, keep all candidates ordered and discard the outdated ones.**

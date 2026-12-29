## Problem

**Let the agent decide while its own orders for this mill and day stay within the limit.**

```text
Input
1
{"usual": 2500000, "limits": {"Godavari Oil": 5000000}, "orders": [{"day": "2026-10-05", "mill": "Kisan Sugar", "lines": [{"bags": 10, "rate": 200000}], "gst": 5}, {"day": "2026-10-05", "mill": "New Rice Mill", "lines": [{"bags": 20, "rate": 150000}], "gst": 0, "freight": 80000}, {"day": "2026-10-05", "mill": "Godavari Oil", "lines": [{"bags": 20, "rate": 150000}, {"bags": 5, "rate": 100000}], "gst": 5}]}

Output
["agent", "owner", "agent"]
```

Three orders for three mills, so each stands alone. The oil mill has its own, higher limit, the other two have the usual one.

## Understand The Problem

- The sum belongs to a mill and a day together.
- Only orders decided by the agent are in it.
- The cost has freight and tax in it, as the bill does.

> **Note:** Many teams also set a limit for the whole day over all suppliers. It is the same sum with another key.

## Coming Up With The Solution

### Example 1: a boy who may spend ₹50 a day at the corner shop without asking

Limit 1000. An order of 700: the agent's, the sum is 700. An order of 400 would make 1100: the owner's, the sum stays 700. An order of 300 makes exactly 1000: the agent's.

**Why this example?** It shows that an order sent to the owner does not close the door for the small one after it.

### Brute force

For each order, add up all earlier ones of the same mill and day again. The answers are right, but the work grows with the square of the number of orders.

### Optimal

Keep a dict from `(mill, day)` to the money spent alone. Work out the cost, read the limit with `get(mill, usual)`, compare the new sum, and store it only when the agent decides.

## Writing The Solution

Read the input, call `who_decides`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) per case and the extra space is O(n).

Common mistake: Writing `limits.get(mill) or usual`. The one mill that the owner wants to watch most closely then gets the usual limit.

**A limit that forgets what was spent a minute ago is no limit.**

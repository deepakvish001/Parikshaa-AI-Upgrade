## Problem

**Give every order its own price while asking the slow price book as little as possible.**

```text
Input
1
{"zones": {"Haldwani": "plain"}, "book": [["C1", 500, "plain", false, 30000], ["C1", 1000, "plain", false, 55000], ["R7", 200, "plain", false, 6000]], "orders": [{"no": 101, "branch": "Haldwani", "day": "2026-03-13", "lines": [{"item": "C1", "size": 500, "qty": 2}, {"item": "R7", "size": 200, "qty": 10}]}, {"no": 102, "branch": "Haldwani", "day": "2026-03-13", "lines": [{"item": "C1", "size": 500, "qty": 1}, {"item": "C1", "size": 1000, "qty": 1}]}]}

Output
{"asked": 3, "orders": [{"no": 101, "total": 120000, "unpriced": []}, {"no": 102, "total": 85000, "unpriced": []}]}
```

There is one branch and one day, so item and size are enough to tell the questions apart. The book is asked three times for four lines, and the totals are 120000 and 85000.

## Understand The Problem

- Four values make a question: item, size, zone, and weekend or not.
- `None` means that the book has no price. It is remembered like a price.
- Each night begins with an empty memory.

> **Note:** "Right alone, wrong in a crowd" is the mark of something kept from an earlier request. Ask the customer to send the one case alone: that test is worth an hour of reading.

## Coming Up With The Solution

### Example 1: one cake, two zones

The town asks for C1 of 500 g and gets 300. The hills ask next. With a key of item and size the answer 300 is found at once, though the book would have said 340. With the zone in the key there is no answer yet, so the book is asked.

**Why this example?** Only the second order is wrong, and only because of the first.

### Brute force

Write down the full question of every line and look it up in a plain list of the questions asked so far. It is right, and the list is read from the start for each line.

### Optimal

Keep a dict whose key is the tuple of the four values. Ask only when the key is not in it. A tuple keeps its parts apart, and testing `key not in known` treats a remembered `None` as an answer.

## Writing The Solution

Read the input, call `price_orders`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(l) per night, for l lines in all and the extra space is O(q), for q different questions.

Common mistake: Adding only the zone, since the complaint was about the hills. The next complaint then comes on Saturday.

**The key of a remembered answer is the whole question.**

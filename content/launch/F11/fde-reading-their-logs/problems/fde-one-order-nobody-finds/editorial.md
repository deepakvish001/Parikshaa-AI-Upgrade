## Problem

**Collect every line about one client's order, although each system calls it by another number.**

```text
Input
1
{"ref": "AM-17", "lines": ["09:15:02.114 gateway ref=AM-17 order=8841 session=S3 msg=order accepted", "09:15:02.150 gateway ref=BK-2 order=8842 session=S3 msg=order accepted", "09:15:02.160 risk order=8841 rule=12 msg=checked", "09:15:02.300 link order=8841 exch=50077 msg=sent to exchange", "09:15:02.410 link order=8842 exch=50078 msg=sent to exchange", "09:15:02.900 link exch=50077 msg=refused by exchange"]}

Output
{"last": "refused by exchange", "lines": [1, 3, 4, 6], "system": "link"}
```

AM-17 leads to order 8841, and 8841 leads to exchange number 50077. Lines 1, 3, 4 and 6 carry one of the three.

## Understand The Problem

- The three IDs are three kinds. A number means something only together with its field name.
- One reference can have several orders.
- The last line tells the client what became of his order, and who to ask.

> **Note:** If the customer's systems pass on no common ID at all, propose one: a trace ID that every system copies. It is the cheapest improvement you can leave behind.

## Coming Up With The Solution

### Example 1: a tie that comes late

Line 1: `exch=9`, refused. Line 2: `order=4 exch=9`. Line 3: `ref=AM-1 order=4`. From AM-1 we learn order 4 in line 3, then exch 9 in line 2. Now all three lines belong, also the first.

**Why this example?** The file has the chain upside down, so a single walk finds only the last line.

### Brute force

Keep a set of known IDs and read the whole file again until nothing new is learnt. It is right, but it parses each line many times.

### Optimal

Split each line once: the text before the first ` msg=` holds the fields. One walk collects the orders of the reference, a second the exchange numbers of these orders. A third walk keeps the lines that hold one of them.

## Writing The Solution

Read the input, call `follow_order`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total length) per case and the extra space is O(n).

Common mistake: Searching for the bare number. `4` is also in `40`, in a session, and in the exchange number of somebody else.

**First the chain of IDs, then the lines.**

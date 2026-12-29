## Problem

**Turn a list of tries into a list of people to call, with the orders that were really lost.**

```text
Input
1
{"tries": [{"client": "BK-17", "order": 1, "result": "refused"}, {"client": "AM-204", "order": 2, "result": "timeout"}, {"client": null, "order": 1, "result": "refused"}, {"client": "BK-17", "order": 1, "result": "ok"}, {"client": "AM-204", "order": 2, "result": "refused"}, {"client": "CD-9", "order": 4, "result": "refused"}, {"client": "CD-9", "order": 3, "result": "timeout"}, {"client": "CD-9", "order": 4, "result": "refused"}]}

Output
[{"client": "CD-9", "orders": [3, 4]}, {"client": "AM-204", "orders": [2]}]
```

BK-17 drops out because a later try got through. CD-9 comes first with two lost orders, then AM-204 with one.

## Understand The Problem

- A record is one try, not one order.
- The key of an order is the pair of client and number.
- A record without a client is a self-test and belongs to nobody.

> **Note:** In a real case `timeout` needs care: the order may have reached the exchange although no answer came back. The desk asks, it does not send the order again.

## Coming Up With The Solution

### Example 1: three clients and one busy app

X tries order 1 five times and never succeeds. Y tries orders 1 and 2 once each and fails. X has five failed tries, Y has two, but Y lost two orders and X lost one. So Y is called first.

**Why this example?** It shows why the number of error lines is the wrong measure of harm.

### Brute force

For each record, search the whole log for a success of the same order. Right, but with 3000 records that is nine million looks.

### Optimal

Walk once and put each pair with an `ok` into a set. Walk again: skip the self-tests and the pairs in the set, and add the order number to its client's set. At the end sort each client's numbers, then the clients by how many they lost and by code.

## Writing The Solution

Read the input, call `whom_to_call`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) per case and the extra space is O(n).

Common mistake: Letting the last try decide. Apps often send an order again although the first copy was accepted, and that second copy is refused.

**Count people and orders, never lines.**

## Problem

**Return the same rows with as few calls to the customer desk as its rules allow.**

```text
Input
2
{"most": 50, "orders": [{"no": 5001, "customer": 310}], "customers": [[310, "Asha Rao", "9810012345"]]}
{"most": 50, "orders": [{"no": 5002, "customer": null}], "customers": []}

Output
{"rows": [{"name": "Asha Rao", "no": 5001, "phone": "9810012345"}]}
{"rows": [{"name": "counter sale", "no": 5002, "phone": null}]}
```

In case 1 one order names one customer, so one call gives the name. In case 2 there is nobody to ask for, and the row is made without a call.

## Understand The Problem

- The limit counts different customers, not orders: two orders of one family need the family once.
- The answer is sorted by `id` and may be shorter than the question. Only the `id` in it says whose data it is.
- "not found" and "counter sale" are two different things to Irfan. The first one needs a look.

> **Note:** The program was never wrong, so no test failed. Such a fault shows itself only when the list grows.

## Coming Up With The Solution

### Example 1: the morning of a big saree shop

Five orders name customers 7, 7, 9, 12 and 7, and `most` is 2. The different ids are 7, 9 and 12. The first call asks for 7 and 9, the second for 12. Then five rows are built from three known customers.

**Why this example?** The program as it was found would make five calls for these rows, three of them for the same customer.

### Brute force

One call for each order. With 400 orders and a third of a second for a call, that is more than two minutes of waiting, and next month it is more.

### Optimal

Walk over the orders once and collect the ids in a set. Cut them into slices of `most`, make one call for each, and put every customer into a dict under its `id`. A second walk builds the rows. For 400 customers and 50 in a call that is 8 calls, under three seconds.

## Writing The Solution

Read the input, call `morning_list`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) per case, with d / most calls and the extra space is O(d).

Common mistake: Cutting the orders into slices instead of the different ids. It looks like batching, but it asks again and again for the same families.

**Ask once for everything you will need, then work with the answer in your hand.**

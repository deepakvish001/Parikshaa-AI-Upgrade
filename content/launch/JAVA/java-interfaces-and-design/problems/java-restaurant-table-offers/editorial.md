## Problem

**How do tables switch offers freely while one shared rule computes the final amount?**

```text
Input                Output
8                    ok
add 1 200            283
add 1 100            bad offer
offer 1 percent 10   283
due 1                paid 283
offer 1 bogo 1       0
due 1
close 1
due 1
```

Table 1 has 300 of food and 10% off, so 270 plus 13. `bogo` gives `null`, so the program keeps the old offer.

## Understand The Problem

- `add` changes the food; `offer` changes only the rule.
- The amount is worked out when asked, never stored.

> **Note:** the flat offer depends on the total at that moment.

## Coming Up With The Solution

### Example 1: the costliest dish comes first

Choose `star 20`, add 500 and then 40. The costliest is 500, so 100 comes off 540. The 440 left gets a charge of 22, and the table owes 462.

**Why this example?** taking the last dish instead would take only 8 off.

### Brute force

Keep the dish prices in a list and add them up for every `due` and `more`. With 50000 dishes and 50000 questions on one table that is billions of steps.

### Optimal

`Offer` has one abstract method, so `Offer.of` can return a lambda that captures `x`. `Billable` writes `due()` once as a default method, using `food()` and `off()`, which the class supplies. `Table` also implements `Comparable`, so `more` is one `compareTo`. Inside the table keep the total and the maximum, updated in `add`, and ask the offer for the discount only when needed. Closing is simply a new `Table`.

## Writing The Solution

Make one `Table`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: working out the discount once, when the offer is chosen; dishes added later are then ignored.

**Store facts in the object, keep the rule behind an interface, and compute the result on demand.**

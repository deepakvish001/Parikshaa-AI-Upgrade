## Problem

**Which comparator puts parcels in the order given by four rules?**

```text
Input             Output
5                 6
add 4 pune 2 30   9
add 9 agra 2 80   4
add 6 kota 1 50
send
send
```

Parcel 6 is the most urgent and leaves first. Parcels 9 and 4 share priority 2, and `agra` comes before `pune`, so 9 leaves next and 4 is left.

## Understand The Problem

- A later rule is looked at only when all earlier ones are equal.
- The `TreeSet` uses your comparator for order and also to decide whether two parcels are the same.

> **Note:** two different parcels may agree in priority, city and weight.

## Coming Up With The Solution

### Example 1: three keys in a row

Take `(2, surat, 4)` and `(2, puri, 90)`. Priorities are equal, so look at the city: `puri` comes before `surat`, and the weight is never read. Against `(2, puri, 15)` the city ties too, so weight 15 goes before 90.

**Why this example?** a later key matters only after a tie, however big its difference is.

### Brute force

Keep a list and scan all of it at every send for the best parcel. With 20000 commands that can reach 100 million comparisons.

### Optimal

`Comparator.comparingInt(Parcel::priority)` builds the first rule. Each `thenComparing` or `thenComparingInt` wraps it and is asked only when everything before returned 0. A `TreeSet` keeps the parcels sorted in this order, so adding and `pollFirst` cost log n. The last key, the unique `id`, makes sure that no two parcels compare as 0.

## Writing The Solution

Read the input, call `dispatchOrder`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q log q) and the extra space is O(q).

Common mistake: stopping at the weight. The `TreeSet` then silently refuses a parcel that equals a waiting one in those three keys.

**Chain the keys in order, and finish with a unique one.**

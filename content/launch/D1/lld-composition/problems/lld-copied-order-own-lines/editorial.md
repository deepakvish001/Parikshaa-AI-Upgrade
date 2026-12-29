## Problem

**Make an order whose copy and whose answers share nothing with it.**

```text
Input               Output
7                   rice:40:2 dal:90:1
add mon rice 40 2   rice:40:2 dal:90:1 tea:25:2
add mon dal 90 1    220
copy mon tue
add tue tea 25 2
show mon
show tue
total tue
```

`tue` begins as `mon` with rice and dal. Tea goes into `tue` only, so `mon` still has two lines and `tue` costs 220.

## Understand The Problem

- A `Line` has open fields: whoever holds one can change it. So an order must never give its own lines away.
- An item that comes again does not make a second line, and its price stays.
- "In both directions" means the old order may change after the copy too.

> **Note:** Copying the list only is a shallow copy; copying the parts as well is a deep copy.

## Coming Up With The Solution

### Example 1: a weekly tea order

`mon` has tea at 5 with quantity 2. We copy it to `wed` and set 9 in `wed`. `mon` still costs 10 and `wed` costs 45. The helper writes 0 on the lines of `wed`, and it still costs 45.

**Why this example?** One change comes through the copy, the other through `lines()`; both must stop at the order.

### Brute force

Copy the list and hand the same list out. It looks right while you only add lines. The first `setQuantity` or the first caller who writes on a line shows that the objects are shared.

### Optimal

The order owns its `Line` objects. `lines()` builds a new list with a new `Line` for each one, and `copy()` uses the same step for a new order. So there is one place that knows how a line is copied. In C++ the lines can be plain values, and copying the vector copies them.

```text
   Order <*>-------------------> Line
   addItem, setQuantity   0..*   item
   total                         price
   lines   -> new Lines          quantity
   copy    -> new Order with new Lines

   order "mon" --> [rice 40 2] [dal 90 1]
   its copy    --> [rice 40 2] [dal 90 1]    (other objects)
```

## Writing The Solution

Make one `Order`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) for a copy and the extra space is O(n).

Common mistake: Thinking that a new list means new lines. `list(...)`, `new ArrayList<>(...)` and `[...lines]` copy only references.

**When you copy the whole, copy the parts it owns.**

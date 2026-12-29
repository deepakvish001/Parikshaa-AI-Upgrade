## Problem

**Put deals into a billing system that already works, without teaching it any kind of deal.**

```text
Input                             Output
9                                 yes
price tea 10                      yes
price samosa 15                   snack:2:60 tea:1:10 samosa:1:15
combo snack 30 2 tea 1 samosa 2   85
add t1 tea 3                      no
add t1 samosa 5                   -
receipt t1
total t1
add t1 dosa 1
receipt t9
```

`snack` fits twice into 3 teas and 5 samosas. The receipt shows it first, then the tea and the samosa left over, and the total of 85 is the sum of these lines.

## Understand The Problem

- The old code works out money in two places, `total` and `receipt`. A new rule would have to go into both.
- A deal knows only its plates and its cost. How often it fits is the canteen's work.
- A closed order keeps its lines, so later prices and deals cannot reach it.

> **Note:** First make the change easy, then make the easy change.

## Coming Up With The Solution

### Example 1: the morning order of a hostel room

Tea costs 10, and the order has 5 teas. The deal `three` gives 3 teas for 24, the deal `two` gives 2 for 18. `three` is used once and leaves 2 teas, then `two` fits once. The bill is 42.

**Why this example?** `two` looked at the plates that were left, not at the whole order.

### Brute force

Copy the combo rule into `total` and `receipt` with an `if` for its kind. The samples may pass, but the two copies drift apart, and the program's own deal has no branch.

### Optimal

`lines(order)` copies the plates, lets every deal take its share and prices the rest. `receipt`, `total` and `close` only read lines, so they always agree. A new kind of deal is a new class.

```text
   Canteen  --------------------->  «interface» Deal
   setPrice, addDeal        0..*    name, needs, cost(separate)
   add, remove, close                    ^           ^
   receipt --+                           |           |
   total   --+--> lines(order)         Combo    PercentDeal
   close   --+    one place            (yours)  (the program's)
```

## Writing The Solution

Make one `Canteen`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(d + i) for a question and the extra space is O(d + i).

Common mistake: Keeping the map that the caller handed to `Combo`. The program fills the same map for the next deal, and the old combo silently changes. Copy it in the constructor.

**When a rule must go into two places, first make them one place.**

## Problem

**Let one bill use any discount through a single method.**

```text
Input            Output
6                240
item 120 2       166
flat 50 200      166
percent 10 100
total
payable
payable
```

Both discounts are worked out on 240: 50 and 24 come off, so 166 is left. A second question gives the same answer.

## Understand The Problem

- `Discount` is a promise: whoever has `amountOff` can be put on a bill.
- The rule about `least` belongs to `FlatOff`, the rule about `cap` to `PercentOff`. `Bill` knows neither.
- Goods may come after a discount, so nothing is worked out before it is asked.

> **Note:** This is polymorphism: one call, and the object decides what it means.

## Coming Up With The Solution

### Example 1: a tea stall's evening bill

Goods for 90 and two discounts, 20 flat from 80 on and 10 % up to 5. On 90 they answer 20 and 5, and 65 is left. If 10 is added, they answer 20 and 5 again, and 75 is left.

**Why this example?** The second question shows that the discounts look at the bill of that moment.

### Brute force

Write one `payable` with an `if` for each kind. It is right for the kinds you know. A new kind means opening `Bill` again, and the program's `RoundDown` is never counted.

### Optimal

Give each kind its own class with `amountOff`. `Bill` keeps a list, takes the total once, adds up the answers and stops at 0. A new kind is a new class, and `Bill` stays closed.

```text
        «interface»
         Discount <-------------- Bill
       amountOff(total)    0..*   addItem, addDiscount
        ^     ^     ^             total, payable
        |     |     |
  FlatOff PercentOff RoundDown (the program's)
```

## Writing The Solution

Make one `Bill`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(d) for a question and the extra space is O(d).

Common mistake: Using `isinstance`, `instanceof` or a name field inside `Bill`. It passes with your own two classes and fails with the first one somebody else writes.

**Do not ask an object what it is, ask it for what you need.**

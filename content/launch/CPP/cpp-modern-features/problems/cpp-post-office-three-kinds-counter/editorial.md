## Problem

**How do we charge and change items that can be one of four different types?**

```text
Input          Output
3 5            119
L 21           53
P 600 1        53
M 250          10
total          returned 1
back 2
back 2
put 1 M 1000
fee 1
```

The three charges are 9 for the letter, 105 for the fragile parcel and 5 for the money order, so `total` prints 119. Sending tray 2 back leaves a `Returned` with due 53.

## Understand The Problem

- A tray holds exactly one of the four types at a time.
- "Started" blocks mean rounding up: 21 grams is two blocks of 20.
- Sending back a returned item must not halve it again.

> **Note:** the sum of 1000 large money orders does not fit in an `int`.

## Coming Up With The Solution

### Example 1: one parcel sent back

Take a tray with a parcel of 1001 grams that is not fragile. It has three started blocks of 500, so its charge is 120. `back` turns the tray into `Returned{60}`. A second `back` finds a `Returned` and leaves it, so the charge stays 60.

**Why this example?** it shows both the rounding up and the rule that protects a returned item.

### Brute force

Store a type number and fields for grams, rupees and due in one struct, then branch on the number in every function. It runs in the same time, but nothing stops you from reading the grams of a money order, and a new kind can be forgotten in one of the branches.

### Optimal

`std::variant` stores one value and remembers its type. `std::visit` looks at that type and calls the matching `operator()` of the visitor, so `Fee` needs four short overloads. If one is missing, the program does not compile. `sendBack` first asks `holds_alternative<Returned>`, and otherwise builds a new `Returned` from the visited charge; assigning it to the tray changes the type the variant holds.

## Writing The Solution

Make one `Fee`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * n) and the extra space is O(n).

Common mistake: writing `grams / 20`, which charges only full blocks; use `(grams + 19) / 20`.

**Let the variant remember the type, and let the visitor handle every type once.**

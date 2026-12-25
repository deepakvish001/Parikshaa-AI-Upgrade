## Problem

**How do four ticket kinds share one round trip rule while each has its own fare?**

```text
Input   Output
3       full 21 37
0 5     senior 21 37
2 10    pass 0 0
3 7     74
```

A full ticket for 5 km costs 21, and both ways cost 42 minus 5, which is 37. The senior pays 21 for 10 km. The pass holder travels 7 km, inside the free distance, so both numbers are 0.

## Understand The Problem

- The variable's type is `Ticket`, but the object in it may be any child.
- `roundTrip` is `final`, so only the fare under it changes.

> **Note:** the half ticket rounds up, the senior ticket rounds down.

## Coming Up With The Solution

### Example 1: a half ticket both ways

Take 2 km. The full fare is 15. A `HalfTicket` object rounds half of 15 up to 8. `roundTrip` is written in `Ticket`, yet its call to `fare` runs the child's method, so the answer is 16 minus 5, which is 11. It is not 25, which the parent's fare would give.

**Why this example?** it shows the parent's code using the child's rule.

### Brute force

One class with an `if` on the ticket code inside `name` and `fare` also works, but every new kind means editing each method, and one forgotten branch gives a wrong fare.

### Optimal

Java chooses an instance method at run time from the real object. So each child overrides `name` and `fare` only. The parent's `roundTrip` and the program around it call those methods on a `Ticket` variable and reach the child's version. `super.fare(km)` lets a child start from the full fare. `@Override` asks the compiler to check that the header really matches.

## Writing The Solution

Make one `Ticket`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(1).

Common mistake: dividing before multiplying in the senior fare, or letting integer division round the half fare down.

**The object decides which method runs, not the variable.**

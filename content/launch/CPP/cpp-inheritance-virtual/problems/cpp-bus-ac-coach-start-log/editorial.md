## Problem

**How do you build a chain of three classes where every level logs its own part?**

```text
Input       Output
2           Vehicle 40
1 40 12     Route 12
2 30 5 22   Total 40
            Vehicle 28
            Route 5
            Cooling 22
            Total 68
```

The first coach is a `Bus`, so `Vehicle` and `Route` are printed and 40 seats are added. The second is an `AcBus`: 28 seats reach `Vehicle`, three lines appear and the total becomes 68.

## Understand The Problem

- The constructor of the top class always runs first, the lowest class last.
- The total is read through a `const Vehicle&`, so it sees the seats stored in the base part.

> **Note:** the seat rule belongs to `AcBus`, so only that class changes the number.

## Coming Up With The Solution

### Example 1: one AC coach

Take `2 45 81 24`. `AcBus` is asked first, but before its body it calls `Bus(43, 81)`. `Bus` calls `Vehicle(43)` before its own body. So `Vehicle 43` is printed, then `Route 81`, and only then `Cooling 24`. The total grows by 43.

**Why this example?** the request goes up the chain, and the printing comes back down.

### Brute force

An `if` on the kind in `main` could print all the lines. It works, but each new coach type then needs the lines of all its parents copied again, and a changed format must be fixed in many places.

### Optimal

Give every class one job. `Vehicle` stores the seats. `Bus` writes `: Vehicle(seats)` and prints the route. `AcBus` writes `: Bus(seats - 2, route)` and prints the cooling line. A class cannot call its grandparent's constructor in this list; it speaks only to its direct parent.

## Writing The Solution

Make one `AcBus`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: subtracting the two seats inside `Bus`, which also shrinks every ordinary bus.

**Pass values up the chain, and let each class do only its own work.**

## Problem

**What does a virtual call give while an object of three levels is being built and destroyed?**

```text
Input   Output
2       Letter in 7
1 7     pay 7
2 5     Letter out 7
        Letter in 5
        Registered in 25
        pay 25
        Registered out 25
        Letter out 5
```

The plain letter has one level. The registered one is built as a `Letter` first, so its first line shows the plain fee.

## Understand The Problem

- Constructors run from the oldest parent down to the class asked for.
- Destructors run in exactly the opposite order.
- `pay` is asked on the finished object.

> **Note:** a child constructor never runs before its parent's.

## Coming Up With The Solution

### Example 1: an express letter of weight 4

`Letter` is built first: the object is only a letter so far, and `fee()` gives 4. Then `Registered`: `fee()` is now its version, 4 plus 20. Then `Express`: 72. Destruction starts with `Express`, still 72, then the express part is gone and `Registered` sees 24, and at last `Letter` sees 4 again.

**Why this example?** the same call gave three different answers inside one object.

### Brute force

Write the formula of each level into its constructor and print it. It gives the same numbers, but every change of a charge has to be repeated in several places.

### Optimal

Simply call `fee()` wherever a line is printed. During a constructor or destructor of class X, the object counts as an X, so a virtual call never reaches a child that is not ready yet or is already gone. Each override calls its parent's `fee()` and adds or multiplies. `protected` lets the children see the weight, and `make_unique` with a virtual destructor cleans up all the levels.

## Writing The Solution

Make one `Express`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: expecting the parent constructor to print the child's fee, as it would in some other languages.

**Inside a constructor or destructor, a virtual call stays at that class's level.**

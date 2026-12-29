## Problem

**Keep a maker for each name and run it when the name is asked for.**

```text
Input                         Output
6                             new
put left lamp 2 wire switch   new
put left wire 0               new
put left switch 0             yes
has left switch               lamp#3(wire#1,switch#2)
get left lamp                 lamp switch wire
names left
```

Three makers are put in and nothing is made. The question for the lamp runs its maker, which asks for wire and switch first. So they get 1 and 2, and the lamp gets 3.

## Understand The Problem

- The container stores functions. A function can wait; a finished part cannot.
- The maker receives the container as a parameter, so it is not tied to one box.
- An unknown name is refused in one place, `get`, also when a maker asks.

> **Note:** This is the heart of every dependency injection container: a map from names to makers.

## Coming Up With The Solution

### Example 1: a cart that needs a frame

The cart is put in and asked for: `unknown frame`. After the frame is put in, the same question makes frame 1 and cart 2.

**Why this example?** The order of putting in does not matter, because the needs are looked up only when they are used.

### Brute force

Write one function with a branch for each name. It is easy to read with three parts. Every new part opens it again, and a test cannot exchange one.

### Optimal

Keep a map from name to maker. `put` writes one entry and compares with what was there. `get` finds the maker, throws when there is none, and calls it with itself. Asking for the needs is the same `get` again.

```text
     Container  o------------>  Maker (one for each name)
     put, get, has, names  0..*   make(container) returns a Part
          ^                          |            |
          |    asks for its needs    |            | makes
          +--------------------------+            v
                                                Part
                                             describe()
```

## Writing The Solution

Make one `Container`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m) for a get that makes m parts and the extra space is O(n).

Common mistake: Making the part inside `put`. It works when all needs came earlier, makes parts nobody wants, and gives the same part to everyone.

**Store how to make a thing, and make it when it is needed.**

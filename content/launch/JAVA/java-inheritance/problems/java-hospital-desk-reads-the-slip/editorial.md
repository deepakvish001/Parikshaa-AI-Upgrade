## Problem

**Which two desk classes charge by the slip's type, charge more at night, and keep their own money?**

```text
Input     Output
4         45
v D C 5   105
v D H 5   65
v N C 5   150 65
t
```

The first child is held as `Child`, so `fee(Child)` runs and returns 45. The second is held as `Patient`, so `fee(Patient)` runs and returns 105. At night the child slip costs 65. The day desk has 150 and the night desk 65.

## Understand The Problem

- The age alone does not tell you the price; the type of the variable does.
- Both desks sit in `Desk` variables, yet the night object still runs its own methods.

> **Note:** `fee(Patient)` and `fee(Child)` are two different methods that only share a name.

## Coming Up With The Solution

### Example 1: one child, two slips

A night visit with slip `H` and age 8: the compiler sees a `Patient` variable and fixes the signature `fee(Patient)`. At run time the desk is a `NightDesk`, so its version of that signature runs: 108 plus 50 is 158.

**Why this example?** the signature came from the variable, the body came from the object.

### Brute force

Put each bill in a list and add the whole list for every `t`. With 60000 lines that is many hundred million steps, and far more if the list is walked by index.

### Optimal

Keep one `long` in `Desk`. Its two methods add their price to it. `NightDesk` overrides both, calls `super`, and adds only the extra to the same field. Each line then costs a fixed number of steps.

## Writing The Solution

Make one `NightDesk`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: replacing only one of the two methods in `NightDesk`, which leaves the other one at the day price.

**Overload is chosen by the label, override by the object.**

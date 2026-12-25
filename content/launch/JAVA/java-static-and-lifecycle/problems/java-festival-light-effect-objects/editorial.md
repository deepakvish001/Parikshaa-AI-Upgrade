## Problem

**How can one method hand out effect objects that each follow their own rule and keep their own memory?**

```text
Input       Output
6           105
M rise 5    110
M rise 5    105
U 1 100     25
U 1 100
U 2 100
C 2 1 2 0
```

Light 1 is used twice before light 2 is touched, giving 105 and 110, while light 2 starts at 105. In the chain the value 0 becomes 15 and then 25.

## Understand The Problem

- `kind` chooses the rule, `k` is fixed at the time of making.
- The memory of `rise` and `echo` belongs to one object.

> **Note:** the same object twice in one chain is used twice.

## Coming Up With The Solution

### Example 1: two echo lights

Make two `echo` lights with `k = 2`. Use the first on 8: it returns 2 and remembers 8. Use the second on 6: it returns 2 as well, because it has its own memory. Now use the first on 1: it returns 8.

**Why this example?** a shared memory would have given 6 in the last step.

### Brute force

Store kind, `k`, count and last value in arrays and write a long `if` at every use. It works, but the rules and the data are far apart.

### Optimal

Inside `make`, return `new Effect() { ... }` for each kind. The body overrides `apply`. It can read the parameter `k`, because `k` never changes. A counter or the last `x` is declared as a field in that body, so every call of `make` creates a fresh one.

## Writing The Solution

Make one `Effects`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * m) and the extra space is O(q).

Common mistake: putting the counter in a `static` field of `Effects`, so all rising lights count together.

**Each object from a factory must own its own state.**

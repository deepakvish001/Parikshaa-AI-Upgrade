## Problem

**Build price rules as functions and join any run of them into one function.**

```text
Input       Output
3 3         20 20
add 5       40 40
round 10    7 7
atmost 40
1 3 12
2 2 31
1 0 7
```

The price 12 becomes 17 after `add 5`, then 20 after rounding up to a multiple of 10, and `atmost 40` leaves it. The second question uses only the rounding rule, and the third uses no rule at all.

## Understand The Problem

- A rule is a value: it can sit in an array and be passed to another function.
- The program adds its own function to the list, so `chain` must really call every function it gets.

> **Note:** `round` always goes up or stays; it never goes down.

## Coming Up With The Solution

### Example 1: a short route

Take rules `atleast 30`, `add 4`, `round 25` and price 10. The first gives 30. The second works on 30, not on 10, and gives 34. The third lifts 34 to the next multiple of 25, which is 50. Doing `round 25` first would give 25, then 30, then 34 instead of 50, so order matters.

**Why this example?** each step visibly starts from the last result.

### Brute force

Keep the kind and number of every rule and, for each question, pick the arithmetic with `if` statements inside one big loop. This is fast enough, but the counting function of the program is not a kind and number, so it cannot be handled this way.

### Optimal

`makeRule` looks at the kind once and returns a tiny arrow function that remembers `x`. `chain` does no work when called: it returns another function which, given a price, loops over the array and replaces the price with `rule(p)` each time. An empty array means the loop does nothing, so the price comes back unchanged. A question costs one step per rule in the slice.

## Writing The Solution

Read the input, call `chain`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * n) and the extra space is O(n).

Common mistake: applying every rule to the original price, or in the reverse order.

**When functions are values, joining them is just a loop.**

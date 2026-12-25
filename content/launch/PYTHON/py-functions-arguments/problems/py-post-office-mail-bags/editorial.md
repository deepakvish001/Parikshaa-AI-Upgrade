## Problem

**How do you give a function a fresh list whenever the caller gives none?**

```text
Input     Output
3         5
new 5     8
new 8     5 2
put 1 2   5 2
          8
```

The two `new` lines make two separate bags, holding 5 and 8. Then 2 is put into bag 1, which becomes 5 2, while bag 2 keeps only 8.

## Understand The Problem

- A call with a bag must change that exact list, not a copy.
- An empty list given by the caller is still a bag.

> **Note:** the starter's default is the trap itself.

## Coming Up With The Solution

### Example 1: two letters without a bag

Suppose the header is `def add_letter(letter, bag=[])`. The first call with letter 3 appends to the default list and returns it. The second call with letter 4 gets the same list, so it returns 3 4, and the first bag has changed too. With `bag=None` each call runs `bag = []` and the bags hold 3 and 4.

**Why this example?** two calls are the fewest that can show the sharing.

### Brute force

You could always copy the given bag and return the copy. That hides the sharing, but the caller's own list never receives the letter, so it is wrong for every `put`. It also costs time in proportion to the bag's length on every call.

### Optimal

Python works out a default once, when the `def` line runs, and uses that same object on every call that leaves the argument out. For a number or a string this is harmless, because they cannot change. A list can. So use `None` as the default. Inside, when `bag is None`, make a new list. Then append and return.

## Writing The Solution

Read the input, call `add_letter`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q^2) and the extra space is O(q^2).

Common mistake: writing `if not bag:` or `bag = bag or []`. An empty bag from the caller is also false, so it is silently replaced.

**Never use a list, dict or set as a default; use `None` and build it inside.**

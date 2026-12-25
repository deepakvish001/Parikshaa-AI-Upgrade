## Problem

**How do you keep a list of letters for every area, where only a real letter creates an area?**

```text
Input          Output
5              7 9
put 1 agra 7   2
put 1 kota 3
put 1 agra 9
show 1 agra
areas 1
```

The two letters for agra stay in the order 7, 9. Kota makes the second area, so `areas` is 2.

## Understand The Problem

- Each counter is its own object, so the map must be a field, not `static`.
- The program changes the lists you hand out, so hand out copies.
- An area with no letters must not be a key.

> **Note:** looking and creating are different jobs.

## Coming Up With The Solution

### Example 1: asking about an empty counter

Start with nothing. `show pune` finds no key and returns an empty list, and the map still has no key. `put pune 4` calls `computeIfAbsent`: the key is missing, so a new list is made, stored and returned, and 4 is added to it. `put pune 2` finds the key and gets the same list back, so the hole holds 4 and 2. `take pune` removes the key and returns that list, and `areas` is 0 again.

**Why this example?** it shows that only `put` may add a key.

### Brute force

Keep every letter in one long list with its area, and filter it for each question. With `20000` operations that can mean hundreds of millions of checks.

### Optimal

A `HashMap<String, List<Integer>>` finds a hole by its name at once. `computeIfAbsent` returns the list for a key and builds it first when the key is missing, so `put` is one line. `getOrDefault` returns a fallback without storing it, so `show` wraps it in `new ArrayList<>(...)`. `remove` returns the old list and drops the key, which keeps `size()` equal to the number of areas in use.

## Writing The Solution

Make one `PigeonHoles`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q + printed) and the extra space is O(q).

Common mistake: calling `computeIfAbsent` in `show`, which leaves an empty hole behind that `areas` then counts.

**Use `computeIfAbsent` to add and `getOrDefault` to look.**

## Problem

**How do you take bags two at a time when you do not know how many there are?**

```text
Input       Output
5           2 11
4 7 2 9 6   2 11
            1 6
            3
```

Weights 4 and 7 make the first trip, 2 and 9 the second. For the third trip the first `next` gives 6 and the second raises `StopIteration`, so 6 travels alone. Three trips are printed.

## Understand The Problem

- The end can come before a trip, or in the middle of a trip.
- The count tells whether the trip had one bag or two.

> **Note:** a weight of 0 is a real bag, not a sign of the end.

## Coming Up With The Solution

### Example 1: three light bags

Take the weights 3, 0, 8. The first `next` gives 3 and the second gives 0: record `(2, 3)`. The next trip gets 8 from the first call. The second call raises `StopIteration`: record `(1, 8)` and stop.

**Why this example?** it shows both a bag of weight 0 and an end in the middle of a trip.

### Brute force

Copy everything into a list and take slices of two. It works, but it needs all the bags at once; `next` needs only two at a time.

### Optimal

Loop for ever. Put the first `next` in its own `try`: if it raises, all bags are gone, so return the list. Put the second `next` in another `try`: if it raises, the bag already in hand makes a trip of one, then return. Otherwise record a trip of two.

## Writing The Solution

Read the input, call `trips`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: writing one `try` around both calls. When the second call raises, the first bag has already left the iterator and is lost. `zip(bags, bags)` loses it the same way.

**Ask where the iterator can end, and catch it there.**

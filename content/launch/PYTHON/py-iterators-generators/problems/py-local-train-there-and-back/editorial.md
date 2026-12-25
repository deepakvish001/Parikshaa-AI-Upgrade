## Problem

**How do you write a class that announces a route out and back, one name per `next`?**

```text
Input           Output
3 7             yes
ana bel cot     ana
1 1 1 1 1 1 1   bel
                cot
                bel
                ana
                end
                end
```

With `ana bel cot` there are five announcements. The sixth and seventh calls come after the journey, so both print `end`.

## Understand The Problem

- The route has `2n - 1` announcements.
- The two trains share the list of names but not their place.

> **Note:** an iterator that has ended stays ended.

## Coming Up With The Solution

### Example 1: a two station route

Take stations `p q`, so there are three announcements. Step 0 is below `n`, so index 0 gives `p`. Step 1 gives `q`. Step 2 is on the way back: index `2 * 2 - 2 - 2 = 0`, so `p`. Step 3 equals `2n - 1`, so `StopIteration` is raised and the step is not changed.

**Why this example?** it has the turn, one name on the way back, and the end.

### Brute force

Make the whole journey as a list, `s + s[::-1][1:]`, and move through it. That is fine, but it copies the route; a step number is enough.

### Optimal

In `__init__` store the list and `self.step = 0`. `__iter__` returns `self`. In `__next__`, raise `StopIteration` if the step has reached `2n - 1`. Otherwise take the index: the step itself on the way out, or `2n - 2 - step` on the way back. Then add 1 to the step.

## Writing The Solution

Make one `RoundTrip`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: keeping the step on the class, `RoundTrip.step`, so that two objects move one shared place. Another is to set the step back to 0 at the end, which starts the journey again.

**An iterator is an object that remembers its own place.**

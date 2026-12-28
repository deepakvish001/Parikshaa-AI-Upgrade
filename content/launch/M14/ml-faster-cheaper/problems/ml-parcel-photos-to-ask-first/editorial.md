## Problem

**Choose `b` photos for a person to check: the most doubtful first, but not two that look alike unless there is no other way.**

```text
Input             Output
1                 2 1 3
4 3 2 2 3
500 450 50 0 0
480 460 60 1 1
700 200 100 5 1
400 300 300 4 1
```

Photo 1 has the smallest margin, 20. Photo 0 is next but lies about 1.41 away, closer than 3. Photo 3 is exactly 3 away, so it is the second one, and both came from the first walk.

## Understand The Problem

- The margin compares the two best kinds, not the best with 1000.
- A distance equal to `d` is allowed.
- The photos taken in the second walk come last in the answer.

> **Note:** A batch chosen by doubt alone is often one photo many times. The distance rule buys more news for the same money.

## Coming Up With The Solution

### Example 1: three photos on a road

Places 0, 1 and 6 with margins 10, 20 and 30, `b` = 2, `d` = 4. Take the photo at 0. The one at 1 is too close. The one at 6 is 6 away, so take it.

**Why this example?** The more doubtful photo at 1 loses to a clearer one, which is the whole point of the rule.

### Brute force

For every photo in line, loop over the taken photos and their coordinates. With 20,000 photos, 1200 taken and 6 coordinates that is 144 million steps in plain Python.

### Optimal

Being too close to a taken photo never ends, so it can be decided once. Keep the array `allowed` in line order. Take the first allowed photo, compute the squared distance from it to all photos at once, and switch off those under `d * d`. Work with squares: they are whole numbers, so "exactly d" is never spoilt by a root.

## Writing The Solution

Read the input, call `photos_to_ask`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n + n b k) and the extra space is O(n k).

Common mistake: Checking the distance to the newest photo only. A photo beside an older one then slips in.

**Sort by doubt, then let every taken photo push its neighbours out.**

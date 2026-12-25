## Problem

**How do you write a class that keeps the runs and names exactly as they were when saved?**

```text
Input     Output
3 2 4     11 2 om
1 4 6     4
om jai    11 2 om
3 0 5     11 2 om 5
4 1 1 0
5 1 dev
7 1 2 0
```

The program overwrites its own array, edits the copy it was given and grows its list, yet innings 1 still has total 11 and two batters. `with` makes a second innings with total 5.

## Understand The Problem

- `final` on a field fixes which array it points to, not what is inside the array.
- There are two doors: the constructor and the getters.

> **Note:** every change has to make a new object.

## Coming Up With The Solution

### Example 1: an open back door

Save an innings from the array `{2, 3}` without copying. The field and the caller's variable now name one array. The caller writes `0` in place 1, and `at(1)` of the saved innings gives 0 instead of 3. With `runs.clone()` in the constructor the two arrays are separate and `at(1)` stays 3.

**Why this example?** the class had no setter, and still it changed.

### Brute force

Copy the data and add the runs on every call. It is right but wastes time: a hundred thousand balls added thousands of times.

### Optimal

In the constructor take `runs.clone()` and `List.copyOf(batters)`, and add up the total once. `runs()` returns another clone. The copied list refuses changes, so it can be returned as it is. `with` clones the array, changes one place and builds a new object.

## Writing The Solution

Make one `Innings`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q + n) and the extra space is O(n).

Common mistake: returning the inner array from `runs()` because it looks cheap; the caller can then write into the object.

**Copy in, copy out, and never change in place.**

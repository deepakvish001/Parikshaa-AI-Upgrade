## Problem

**How do you remember only the first time of each name, and keep the names in the order they appeared?**

```text
Input     Output
3         300
om 300    320
uma 320   300
om 400    om 300
          uma 320
```

The first swipe of `om` stores 300. His second swipe returns that 300 again, and the final log lists `om` before `uma`.

## Understand The Problem

- Each swipe prints the stored time, which is not always the time of this swipe.
- The final list follows the order of first appearance.

> **Note:** "first" is about the input order, so a smaller time that arrives later does not replace the old one.

## Coming Up With The Solution

### Example 1: a late message

Start with `log = {}`. Swipe `asha 500`: the key is new, so 500 is stored and returned. Swipe `asha 100`: the key exists, so nothing is written and 500 is returned. Swipe `om 6`: new again, stored after `asha`.

**Why this example?** the second swipe has a smaller time, and it shows that the first stored value wins.

### Brute force

Keep a list of pairs and search it for every swipe. It works, but each search walks the list, so many different names make it slow and the code longer.

### Optimal

`log.setdefault(name, time)` does both jobs in one call. If `name` is missing it writes `time`; in all cases it returns the value now stored. A Python dictionary also keeps its keys in the order of insertion, so printing `log.items()` gives the students in the order they first came.

## Writing The Solution

Read the input, call `note_entry`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(q).

Common mistake: writing `log[name] = time` for every swipe, which keeps the last time.

**`setdefault` writes once and never overwrites.**

## Problem

**Which two decorators check the role and keep recent files, and what does each stacking order print?**

```text
Input               Output
2 7                 asha:v0
front doctor asha   denied
front guard asha    ravi:v0
back nurse ravi     ravi:v0
back guard ravi     ravi:v0
edit ravi           open_file 2 1 1 ravi ravi
back doctor ravi
info back
```

At the back door the guard gets `ravi:v0`, because the cache is above the check and answers before `allow` runs.

## Understand The Problem

- The key ignores the role, so anyone who reaches the cache can hit a stored file.
- A call that raises counts as a miss and stores nothing.

> **Note:** an edit does not clear a cache, so old text can come back.

## Coming Up With The Solution

### Example 1: size 1 at the front door

Door `front` with size 1. A doctor reads `a`: miss, stored. A guard asks for `a`: `allow` refuses, the cache is never reached, the counts stay. A nurse reads `b`: miss, `a` is dropped. `info` shows 0 hits, 2 misses and one kept name, `b`.

**Why this example?** the upper decorator decides whether the lower one is reached at all.

### Brute force

A list of pairs searched from end to end, with the order of checks written by hand for each door, prints the same. Each request can then cost `size` steps.

### Optimal

`allow` raises before calling. `keep` gives each decorated function its own `OrderedDict`: a hit calls `move_to_end`, a miss calls the function and, only if it returns, stores and drops the first key while the size is too big. `cache_info` is an attribute of the wrapper, and `functools.wraps` copies the attributes outward.

## Writing The Solution

Read the input, call `keep`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(size).

Common mistake: putting the cache above the check in real code, which serves private files to anyone.

**Check who is asking before you answer from memory.**

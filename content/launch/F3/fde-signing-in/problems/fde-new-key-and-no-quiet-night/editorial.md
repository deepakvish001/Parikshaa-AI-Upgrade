## Problem

**Move all programs to a new key and switch the old one off only when nobody uses it.**

```text
Input
1
{"today": 100, "quiet": 2, "nights": 5, "keys": [{"id": "K7", "made": 60, "last_used": 100}], "programs": [{"name": "bills", "key": "K7", "every": 1, "next": 1, "with_new": 200}, {"name": "tax", "key": "K7", "every": 7, "next": 3, "with_new": 200}], "others": []}

Output
{"days": 2, "keys": ["K8"], "log": ["create K8", "set bills K8", "try bills", "set tax K8", "try tax", "revoke K7"], "result": "done", "stopped": 0}
```

Two moves with a test call each, then two quiet days, then the revoke. No call was refused in the 40 days after it.

## Understand The Problem

- `last_used` sees everybody, also those who are on no list.
- The function may be started again after a stop, so it reads the state and remembers nothing.
- `stopped` counts what customers would feel.

> **Note:** If the key had been stolen last night, you would not wait: revoke at once, and tell people that some programs will stop.

## Coming Up With The Solution

### Example 1: an old key last used on day 50, `quiet` 5, a hidden PC that calls on day 55

Days 51 to 54 are quiet. On day 55 the count would be 5, but the PC calls that day, so `last_used` is 55. The key goes on day 60, if nobody calls again.

**Why this example?** Whoever counts the days himself, without reading `last_used` again, switches the PC off on day 55.

### Brute force

List all future calls with the old key and find the first gap of `quiet` days. The numbers agree, but nobody can list the calls of a PC he does not know.

### Optimal

Create a key only if one lives. Tell old from new by `made`. Move, try, set back if needed. Then a loop that looks first and waits second: read the keys, compare, revoke or wait. Each step can be repeated safely.

## Writing The Solution

Read the input, call `change_key`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(p + d) steps per case, d the days waited and the extra space is O(1).

Common mistake: Calling `create()` first in every run. After a stop halfway a third key pushes out the oldest, and every program that was not moved yet stands still.

**The list says who should use the old key; `last_used` says who does.**

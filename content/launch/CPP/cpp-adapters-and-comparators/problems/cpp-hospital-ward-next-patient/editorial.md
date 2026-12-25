## Problem

**How can a priority queue serve patients whose levels change or who leave?**

```text
Input   Output
7       3
A 5 2   9
A 3 2   5
C 5 2   waiting 0
N
A 9 8
N
N
```

The change to the same level moves patient 5 behind patient 3. So 3 is called, then 9, then 5.

## Understand The Problem

- `waiting` counts patients, not heap entries.
- Every accepted change is a new setting time.

> **Note:** a heap only lets you look at the top, so stale entries must be recognised there.

## Coming Up With The Solution

### Example 1: an old entry that looks right

Admit patient 4 with level 6, then patient 8 with level 6. Change 4 to 2 and back to 6. The heap now holds two level 6 entries of patient 4. The first one is older than patient 8's but stale, because the map holds a newer number for 4. So 8 is called first.

**Why this example?** checking only the level would accept the stale entry.

### Brute force

Keep a map and scan all waiting patients for each call. With 30000 operations this is hundreds of millions of steps in the worst case.

### Optimal

Each time a level is set, push an entry with a running number and store that number for the patient. `leave` just erases the patient from the map. `next` pops until the top entry's number equals the stored one, then erases the patient and returns the id. Every entry is pushed once and popped at most once, so all operations together cost O(q log q).

## Writing The Solution

Make one `Ward`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q log q) and the extra space is O(q).

Common mistake: telling fresh from stale by the level value.

**Do not delete from the middle of a heap; mark, and skip at the top.**

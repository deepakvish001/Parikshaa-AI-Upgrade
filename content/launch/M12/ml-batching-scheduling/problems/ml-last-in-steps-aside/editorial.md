## Problem

**Follow a server that throws out its latest request whenever the next step does not fit, and count when all are finished and what was read twice.**

```text
Input   Output
2       5 6
2 10    1 5
0 2 5   5
0 3 3   0 0
1 5
4 1 1
```

Two requests grow to 9 of 10 places after step 2. The second leaves, waits for the first and comes back in step 6 with 5 tokens to read again.

## Understand The Problem

- Room is checked for the coming step, one more token each.
- Written text survives; only the notes in memory are lost.
- The one thrown out waits at the very front, so its turn is kept.

> **Note:** Reading many tokens again is quick beside writing them one by one. That is why servers prefer this to refusing people at the door.

## Coming Up With The Solution

### Example 1: three requests, limit 7

All bring 1 token and need 3. Step 1 holds 6. Step 2 would need 9, so the third goes out and the two hold 6. Step 3 would need 8, so the second goes out too. The first ends in step 3, and both come back in step 4.

**Why this example?** It shows that the second one thrown out stands before the first one.

### Brute force

Play each step. With 2,000 answers of 100,000 tokens that is 200 million tokens.

### Optimal

Between two events nothing changes but the size of those inside. Take the nearest of three: the fewest tokens still to write, the free places divided by the number inside, and the next arrival. Move the time and all counters by that many steps, then do the out and in parts again.

## Writing The Solution

Read the input, call `serve`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(events · requests inside) and the extra space is O(n).

Common mistake: Checking only what is held now. The step itself needs one more place for every request, so the memory runs over in the middle of it.

**Drop the latest, keep its text, and give its turn back first.**

## Problem

**Run the desk commands and print the answer of each.**

```text
Input       Output
6           OK
ADD 7 1 5   OK
ADD 9 2 3   5
BOOST 9 2   7
SERVE       9
SERVE       EMPTY
SERVE
```

Token 7 and token 9 end with the same priority 5. Token 7 got it first, so it is served first, then 9, then nothing is left.

## Understand The Problem

- A boost gives a new place in the queue of that priority.
- LEAVE removes only tokens this student still has waiting.
- An id can come back after it is gone.

> **Note:** A heap can give the best item quickly but cannot delete a middle one. So leave dead entries inside and check them later.

## Coming Up With The Solution

### Example 1: two tokens and a boost

Add token 3 with priority 1 and token 4 with priority 6. Boost token 3 by 7, so it has 8. SERVE gives 3, and the next SERVE gives 4.

**Why this example?** It shows that the old entry of token 3 with priority 1 stays in the heap and must be ignored.

### Brute force

Keep a list and scan it for every command. With 50000 commands and tens of thousands of waiting tokens this is billions of steps.

### Optimal

Keep a hash map from id to priority and stamp, a max heap of (priority, stamp, id) and a list of (id, birth) per student. ADD and BOOST push a new entry. SERVE pops until the entry matches the live stamp. LEAVE walks the student list once and then clears it, so each entry is walked once in total.

## Writing The Solution

Read the input, call `serve`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:help-desk-token-service-run]]

The time complexity is O(q log q) and the extra space is O(q).

Common mistake: not checking the stamp, or letting an old list entry of a student delete a reused id.

**Do not delete from a heap: make the entry invalid and skip it.**

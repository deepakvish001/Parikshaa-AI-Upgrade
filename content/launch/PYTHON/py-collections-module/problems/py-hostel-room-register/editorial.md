## Problem

**How do you group names by room and answer questions without changing the register?**

```text
Input     Output
3 3       aman ravi
12 aman   neha
7 neha    aman ravi
12 ravi   rooms: 2
12
7
12
```

Aman and Ravi arrived for room 12 and Neha for room 7, so the register has two rooms. Room 12 is asked twice and printed the same way both times.

## Understand The Problem

- A record is one student: a room and a name.
- The same name can appear twice and is kept twice.
- The last line counts the rooms that have someone in them.

> **Note:** looking at a register and writing in it are two different actions.

## Coming Up With The Solution

### Example 1: a question about an empty room

Take the records `4 sam`, `8 lia`, `4 dev`. Room 4 is new, so it gets an empty list and then sam. Room 8 gets its list and lia. Room 4 already has a list, so dev is added after sam. A question about room 6 must print `empty`, and the register must still hold rooms 4 and 8 only.

**Why this example?** one missed rule here changes the last line even though every answer looks right.

### Brute force

For each question, walk through all records and pick the names with that room. With 10000 records and 10000 questions this is 10^8 checks, too slow in Python.

### Optimal

`defaultdict(list)` creates an empty list the first time a room is used, so building the register is one `append` per record. For a question, call `get(room, [])`: it returns the list when the room is there and a throwaway empty list otherwise, and it never inserts a key.

## Writing The Solution

Read the input, call `build_register, people_in`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + q + output) and the extra space is O(n).

Common mistake: writing `register[room]` in `people_in`; on a `defaultdict` this adds every asked room, and the room count grows.

**Use `[]` to add to a defaultdict and `get` to look into it.**

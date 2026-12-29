## Problem

**Give a class exactly one object, and one door through which everybody gets it.**

```text
Input                   Output
5                       dark
set office theme dark   none
get gate theme          2
get gate lang
set gate lang hindi
count gate
```

The gate asks after the office has set the theme. It gets the same object, so it reads `dark`, and its own setting makes two keys.

## Understand The Problem

- The static field belongs to the class; the settings belong to the object.
- `getInstance()` makes something only once. After that it only returns.
- "Same object" is more than "same content": the program compares the objects themselves.

> **Note:** This shape is called a singleton.

## Coming Up With The Solution

### Example 1: the notice board of a hostel

Room 4 asks for the board and reads `none` under `dinner`. Room 9 asks and writes `dinner poha`. Room 4 looks again at the board it already holds and reads `poha`.

**Why this example?** Room 4 asked before the change, which is where copies are found out.

### Brute force

Let each desk make its own config and copy every change to the others. It works while somebody remembers all the desks. A new desk or a forgotten copy, and two desks disagree.

### Optimal

The class guards its own number of objects, because only the class can: the constructor is private and the one object lies in a static field. The first `getInstance()` fills the field, all others return it. Settings are plain fields of that object, so nothing has to be carried around.

```text
  desk office ---+
                 |      +---------------------------+
  desk gate   ---+----> | AppConfig                 |
                 |      | - one: AppConfig (static) |
  desk lab    ---+      | - values: key -> value    |
                        | + getInstance() (static)  |
                        | + set, get, count         |
                        +---------------------------+
```

## Writing The Solution

Make one `AppConfig`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a command and the extra space is O(k).

Common mistake: Making the settings static but handing out a new object each time. The values agree, yet there are many objects, and the first field that somebody forgets to make static is no longer shared.

**One static field, one private constructor, one method that returns the same object.**

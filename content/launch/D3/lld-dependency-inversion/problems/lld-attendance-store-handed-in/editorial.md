## Problem

**Let the attendance app work on any store that it is handed.**

```text
Input              Output
7                  yes
open gate memory   no
mark gate 1 3      yes
mark gate 1 3      2
mark gate 1 1      2 4
present gate 1     0
absent gate 1 4
present gate 2
```

Roll 3 is saved once and refused the second time. With rolls 1 and 3 present, 2 and 4 are missing out of 4, and day 2 is empty.

## Understand The Problem

- The app decides who may be marked. The store only keeps rows.
- `rolls(day)` comes in any order, so `absent` may not lean on it.
- Another app and the scanner write too, so a copy inside the app grows old.

> **Note:** The rules used to depend on one way of storing. Now both the rules and the store depend on a small interface. That is dependency inversion.

## Coming Up With The Solution

### Example 1: the library door and the library desk

Both apps stand on one store. The door marks roll 8 on day 4. The desk marks roll 8 on day 4 and gets false, because it asks the same store. Both now answer 1 present.

**Why this example?** Nothing was passed between the two apps, only the store was shared.

### Brute force

Leave the rows in a field of the app. Each app is right alone, but two apps never see each other's rows, and a new kind of store means writing the app again.

### Optimal

Take the store in the constructor and keep it in the only field. `mark` asks `has` and then `save`, the other two read `rolls`. The app names no class of store, so `BookStore` works although you never saw its code.

```text
  AttendanceApp ----------> «interface»
  mark, present, absent     AttendanceStore
                            save, has, rolls
                              ^          ^
                              |          |
                         MemoryStore  BookStore (the program's)
```

## Writing The Solution

Make one `AttendanceApp`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r + size) for a question and the extra space is O(r).

Common mistake: Taking the store as a parameter and still writing `new MemoryStore()` inside. The signature looks right, but the app goes on talking to a store nobody else can reach.

**Let a class ask for what it needs, not build it.**

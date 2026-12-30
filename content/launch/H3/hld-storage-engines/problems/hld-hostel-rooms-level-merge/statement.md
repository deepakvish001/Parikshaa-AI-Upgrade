**Write a class `RoomLevels` that keeps a hostel's room list on several levels, merges a level that is too large into the next, and forgets a deleted room only when that is safe.**

Entries are pairs `(room, name)`. `name` is the student there, or `None`: a **delete mark**, "room given up". A run is a list of entries sorted by room, each room at most once.

The program makes `RoomLevels(base, grow)`. Your object has a list `levels`: `levels[0]` is the run of level 1, `levels[1]` of level 2, and so on; an empty level is an empty list. Level 1 is the newest. Level `L` may hold at most `base * grow^(L-1)` entries, delete marks included.

`flush(run)` takes a new run, newer than everything stored:

1. Merge it into level 1.
2. If level 1 now has too many entries, merge **all** of it into level 2 and leave level 1 empty. Then check level 2 the same way, and so on down, until a level is not too large.

**A merge into level `T`:** for a room on both sides the newer entry stays and the older one goes. Then look at each delete mark in the result:

- Levels **below** `T` (larger numbers) may still hold an older name of the room. A level may hold a room if the room lies between the first and the last room of its run, both included. Use only these two ends, even if the room itself is not in the run.
- Keep the mark if at least one level below `T` may hold the room. Remove it if none may.

This also holds when `T` was empty before.

**In Java, C++ and JavaScript.**

- An entry `(room, name)` is an `Entry` in Java and C++ (`new Entry(room, name)`, `Entry{room, name}`) and an object `{ room, name }` in JavaScript.
- The name of a delete mark is `null` in Java and JavaScript, and `nullopt` in C++, where `name` is an `optional<string>`.
- `levels` is a `List<List<Entry>>` in Java, where `levels.get(0)` is level 1. In C++ it is a `vector<Run>`, and a `Run` is a `vector<Entry>`. In JavaScript it is an array of arrays.

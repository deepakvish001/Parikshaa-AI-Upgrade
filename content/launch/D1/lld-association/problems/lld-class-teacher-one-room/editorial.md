## Problem

**Keep a one to one link true while partners change.**

```text
Input             Output
6                 yes
take anita 6a     anita
teacher 6a        no
assign 6a anita   yes
assign 6b bose    6b
room bose         -
room charu
```

`anita` takes `6a`, and the room gives her name back. The same link asked for by the room is not new, so it says `no`.

## Understand The Problem

- Each side holds one field, not a list: the partner or null.
- `take` and `assign` are one action seen from two sides, and must have one result.
- A new link may end two old links: the teacher's and the room's.

> **Note:** The rule "at most one" belongs in the classes. If the caller has to call `leave()` first, some caller will forget.

## Coming Up With The Solution

### Example 1: two scooters and two parking places at a hostel

Scooter X stands on place 1, scooter Y on place 2. X is given place 2. First X leaves place 1, which is now free. Then place 2 lets go of Y, which now stands nowhere. Then X and place 2 note each other.

**Why this example?** After the move every one of the four gives a right answer, also the two that nobody called.

### Brute force

Keep only `room.teacher` and search all rooms for a teacher's own. A teacher then needs a list of the whole school, and each question costs a walk through it.

### Optimal

Write `leave` and `clear` so that each frees both ends: empty your own field first, then tell the partner. `take` checks for the same room, calls `leave`, sets its field and calls `assign`, which does the same from its side. The checks stop the calls.

```text
   Teacher  <-------------->  Room
   name()    0..1      0..1   name()
   room()                     teacher()
   take(room)                 assign(teacher)
   leave()                    clear()

   before:  A -- r1    B -- r2        A.take(r2)
   after:   A -- r2    B    r1
```

## Writing The Solution

Make one `Teacher`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for every call and the extra space is O(1) for each object.

Common mistake: Setting the two new fields and stopping there. The new pair looks perfect, but the old room still names its teacher and the old teacher still names his room.

**Before you tie a one to one link, untie the old one at both ends.**

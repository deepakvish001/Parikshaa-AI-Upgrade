## Problem

**Keep one link true on both of its sides.**

```text
Input              Output
5                  yes
enrol asha maths   yes
admit music asha   maths music
courses asha       asha
students maths     no
enrol asha music
```

`asha` takes `maths` herself and `music` admits her, so she has both. The last `enrol` finds the link that `music` made and returns false.

## Understand The Problem

- One student has many courses and one course has many students, so each side needs a list.
- The objects are linked, not their names: `courses()` gives `Course` objects, and you can go on from there.
- A returned list belongs to the caller. The list inside belongs to the object.

> **Note:** This is a two-way association: each object can reach the other.

## Coming Up With The Solution

### Example 1: a school's club day

`ravi` enrols in `chess`. He writes `chess` on his list and calls `chess.enrol(ravi)`. The club writes `ravi` and calls him back. He sees `chess` on his list and answers false, so the calls stop.

**Why this example?** The walk shows why the check stands first and why your own side changes before the other is told.

### Brute force

Keep the links only in the courses. Then `student.courses()` has to search through all courses, and a student has no such list. You would need a global list, which ties every school to one.

### Optimal

Give both classes the same three steps: look whether the link is there, change your own list, tell the other object. No class touches the inside of the other, and the program can call either side. The getters return copies.

```text
   Student  <------------------>  Course
   name()      0..*      0..*     name()
   enrol(course)                  enrol(student)
   drop(course)                   drop(student)
   courses()                      students()

   student.enrol(c) -> c.enrol(student) -> already there, stop
```

## Writing The Solution

Make one `Student`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k) for a call, k links of one object and the extra space is O(links).

Common mistake: Changing only the side that was called. It looks right as long as you ask the same side, and fails on the first question to the other one.

**A link with two ends has one rule: no method may leave only one end changed.**

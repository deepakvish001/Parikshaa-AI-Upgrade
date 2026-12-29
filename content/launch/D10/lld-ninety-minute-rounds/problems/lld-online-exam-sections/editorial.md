## Problem

**Run each student through timed sections and give results that follow the questions as they are now.**

```text
Input                        Output
12                           yes
section maths 10             yes
section words 5              yes
add maths q1 choice b 4 1    yes
add words q2 range 10 12 3   yes
start mina                   yes
answer mina q1 b             maths 10
where mina                   words 5
pass 10                      yes
where mina                   yes
answer mina q2 11            4 3 7
next mina
report mina
```

At minute 10 the first section closes and the second opens with 5 minutes. Both answers are right, so the report says 4, 3 and 7.

## Understand The Problem

- Each student has a clock position of their own; the exam only knows the plan.
- A section may end while nobody calls, even two of them.
- The marks depend on the question of today, not on the one that was answered.

> **Note:** `Question` hides how marks are given, `Sitting` hides how time moves, `Exam` hides neither job inside its own ifs.

## Coming Up With The Solution

### Example 1: a mock test in a hostel

Two sections of 5 and 8 minutes. Tara starts at minute 0 and comes back at minute 7. The first section ended at 5, so the second began at 5 and has 6 minutes left. She leaves at 9, and 9 is her finishing minute.

**Why this example?** Two of the times were never announced to the program; they were worked out.

### Brute force

Hold maps for place, time and marks in one big class, and add marks when an answer comes. Each minute sweeps over all students. A corrected key means finding who answered, taking old marks away and adding new ones, and a new kind of question means another `if`.

### Optimal

A `Sitting` keeps its place, the minute its section began and the raw answers. One method brings it up to the present minute, and all others go through it. The report asks every question to check the kept text, so a replaced question needs no repair. The ranking uses the report and the sitting's last minute.

```text
   «interface»                                      «interface»
    Question <------------- Exam ---------------->  Clock
  check(answer)    0..*      |  sections, start     now()
    ^    ^    ^              |  answer, report
    |    |    |              |  ranking
 Choice Range Essay          v 0..*
         (the program's)   Sitting (one student)
                           catchUp, leave, answers
                             |
                             v 1..*
                           Section: name, minutes, ids
```

## Writing The Solution

Make one `Exam`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(questions) for a report and the extra space is O(students · questions).

Common mistake: Opening the next section at the minute of the next call. A silent student then gets time for free.

**Keep the raw facts, texts and starting minutes, and let the answers come from them.**

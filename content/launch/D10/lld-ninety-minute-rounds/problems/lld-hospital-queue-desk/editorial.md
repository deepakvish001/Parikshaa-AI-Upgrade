## Problem

**Give tokens, keep the calling order of each department, and show each called token once.**

```text
Input               Output
11                  yes
dept eye            yes
dept bone           eye-1
arrive eye asha     eye-2
arrive eye ravi     bone-1
arrive bone meena   none
arrive bone asha    yes
emergency ravi      eye-2 eye-1
waiting eye         eye-2
next eye            bone-2
move asha bone      eye:eye-2
board
```

Ravi became an emergency, so `eye-2` stands before `eye-1` and is called. Asha was refused by `bone` earlier, so the move gives her its next number, `bone-2`.

## Understand The Problem

- A number belongs to a department, not to the desk, and never to a class variable.
- A patient waits in one place at most, so the desk needs one map from patient to department.
- The board hears about real calls only.

> **Note:** Say the split aloud before you code; in a 90-minute round it saves the last thirty.

## Coming Up With The Solution

### Example 1: a small clinic with two doors

Door x has tokens 1 to 4. Token 3 becomes an emergency, then token 1. The order is 3, 1, 2, 4. Token 1 moves to door y, where one emergency waits, and stands second there. Door x now holds 3, 2, 4.

**Why this example?** It shows both rules for emergencies, inside one door and across two.

### Brute force

Keep one list of all patients with a department, a flag and two times, and sort it for each question. It gives right answers, but every rule sits in one long class and each change touches all of it.

### Optimal

`Department` has the count, the urgent line and the normal line, and answers with the whole order. `QueueDesk` finds the department, refuses bad calls and tells the board. A move asks the old department whether it was an emergency and passes that on, so no rule is written twice.

```text
   «interface»
     Board <----------- QueueDesk
  show(dept, token)     arrive, emergency, move, leave,
        ^               callNext, waiting
        |                   |
     WallBoard              | 0..*
  (the program's)       Department
                        name, last number,
                        urgent line, normal line
```

## Writing The Solution

Make one `QueueDesk`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) for a call and the extra space is O(n).

Common mistake: Building `move` from `leave` and `arrive`. It looks like clean reuse, but the emergency is lost between the two calls.

**Put the rule where its data lives, and the desk stays short.**

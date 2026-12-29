## Problem

**Lead a form through its states, let only the right person move it, and keep a history that is always true.**

```text
Input                 Output
7                     OK
form f1 asha          OK
centre f1 asha pune   WRONG_STATE
submit f1 asha        OK
submit f1 asha        LOCKED pune
lock f1 clerk         asha:DRAFT>SUBMITTED clerk:SUBMITTED>LOCKED
state f1
history f1
```

asha writes a centre and submits. Her second `submit` fails because the state is checked first. The clerk locks the form, so the history has two moves.

## Understand The Problem

- Each method has a state it starts from and a person it belongs to. Both are asked before anything is touched.
- `setCentre` changes the form but not its state, so it is not in the history.
- When the form is `LOCKED`, the last move is always the lock.

> **Note:** A history that is written by the same method that changes the state cannot disagree with it.

## Coming Up With The Solution

### Example 1: ravi's form

ravi submits, and the clerk locks: SUBMITTED to LOCKED. The clerk unlocks and the form is SUBMITTED again. ravi corrects it, the head locks. Now the clerk is refused, and the head's unlock leads to CORRECTED.

**Why this example?** The same call `unlock` ends in two different states, so the target must be looked up.

### Brute force

Add a field for the locker, one for the state before the lock, one for "was corrected". Every method must then keep all of them right, and a forgotten line is a bug nobody sees for weeks.

### Optimal

Each public method checks and then calls the private `move`. That method notes who, from where and to where, and changes the state. `unlock` reads the last note: its `who` is the only right person, its `before` is the target. `history()` gives a copy.

```text
  ExamForm -------------------> «enum» State
  - student, centre, state 1    DRAFT SUBMITTED CORRECTED LOCKED
  - history ---------> Move
  + setCentre()   0..* who, before, after
  + submit(), correct()
  + lock(), unlock()  --------> «enum» Result
  + history()                   OK WRONG_STATE WRONG_PERSON NO_CENTRE

  DRAFT --> SUBMITTED --> CORRECTED
              ^  |          |  ^
              v  v          v  |
              LOCKED (unlock goes back to where it came from)
```

## Writing The Solution

Make one `ExamForm`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a move, O(m) for the history and the extra space is O(m).

Common mistake: Handing out the inner list. Whoever empties it takes away the past, and `unlock` no longer knows where to go.

**Change the state in one place, and write the history in that same place.**

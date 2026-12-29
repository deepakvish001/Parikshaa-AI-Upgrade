## Problem

**Give each leave request a clear word, and let the manager settle the long ones.**

```text
Input                 Output
7                     approved
person asha 10        notice
ask asha casual 2 3   manager
ask asha earned 1 6   approved
ask asha study 5 20   3
settle asha yes       balance
left asha
ask asha sick 4 0
```

2 days are approved at once. The `earned` request comes too late. 5 days wait, the manager agrees, and 3 days are left, too few for 4.

## Understand The Problem

- The three bits of the old code are three questions: balance, notice, length.
- A waiting request takes nothing, so the days left may go down before the manager answers.
- The order of the rules decides which reason is given.

> **Note:** `0x702` was a table of notices, four bits for each kind. The new kind needs 20, and four bits end at 15.

## Coming Up With The Solution

### Example 1: 8 days left, requests for 5 and 3 days of `sick`

The 5 days wait for the manager. The 3 days are approved at once, and 5 are left. The manager agrees to the first: 5 fits exactly, and 0 are left. With one more day taken before, the answer would be `balance`.

**Why this example?** It shows why the days left are looked at twice.

### Brute force

Widen the packed number and add more masks. It is still a riddle: the two reasons for a no share one test, and nobody can check the rules by reading.

### Optimal

Put the notices into a table with the names of the kinds, and give the limit of 3 a name. Then `ask` has one line for each rule, in the order of the rules. A queue holds the waiting days. This shape is right because the code now reads like the leave rules: a new kind is one entry, and a new reason is one line.

```text
  LeaveDesk
  -----------------------------------------
  NOTICE    casual 2, sick 0, earned 7, study 20
  LONG      3
  left      days
  waiting   queue of days, oldest first
  -----------------------------------------
  ask(kind, days, notice)
  settle(agreed)
  left()
```

## Writing The Solution

Make one `LeaveDesk`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a request and the extra space is O(w) for the waiting requests.

Common mistake: Trusting the check made in `ask` when the manager agrees days later. The days left may be fewer by then and would fall below 0.

**Write code that a tired colleague understands at the first reading.**

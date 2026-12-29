## Problem

**Lend copies, keep a fair line for each title, and take fines by a rule from outside.**

```text
Input                       Output
9                           ok
open main 10 2 daily 2 15   1
copies main maths 1         6
borrow main asha maths 1    owes
hold main ravi maths        ok
back main asha maths 14     0
borrow main asha maths 14   none
borrow main ravi maths 14
pay main asha 10
borrow main asha maths 15
```

The due day is 11, so day 14 is 3 days late and costs 6. The copy that came back is kept for Ravi. Asha pays 10 for a debt of 6 and gets `0`, then `none`.

## Understand The Problem

- A copy is in one of three places: lent, kept for a member, or on the shelf.
- When a copy is on the shelf, the line is always empty.
- The late days belong to the library, the price of them to the policy.

> **Note:** A list you hand out is an open door, unless it is a copy.

## Coming Up With The Solution

### Example 1: one atlas and three children

John has the only atlas. Asha waits at place 1, Farah at place 2. John brings it back, so it is kept for Asha. She gives it up, and it is kept for Farah. The shelf stays at 0 the whole time.

**Why this example?** The second move is the one that is easily forgotten.

### Brute force

Put a dictionary for each fact into `Library`. Then `addCopies`, `giveBack` and `dropHold` each decide who gets a copy, and one of the three will forget the line.

### Optimal

A small class `Title` holds shelf, kept members and line, and every freed copy goes through its one method. `Library` keeps loans and debts and puts the checks of `borrow` in order. It asks the policy it was given, only for a late book.

```text
   «interface»
   FinePolicy <---------- Library ------------> Title  (one a name)
  fine(daysLate)   asks   loans, debts   0..*   shelf, kept, line
    ^       ^             borrow, hold          arrive, giveTo,
    |       |             giveBack, pay         join, leave
 DailyFine  the program's own
```

## Writing The Solution

Make one `Library`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(w) for a call and the extra space is O(copies + w).

Common mistake: Raising the shelf count directly when a kept copy is given up. The next person at the desk takes it, and the one who waited longest gets nothing.

**When three paths lead to the same event, give the event one method.**

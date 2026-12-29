## Problem

**Split one class of unrelated functions into three classes that each keep their own numbers.**

```text
Input                         Output
6                             2-1
hostel ganga 8 80 30 4 3 50   yes
room ganga 17                 2280
floor ganga 17 20             2400
mess ganga 30 4               50
mess ganga 30 3
fine ganga 20
```

Room 17 has 16 rooms before it, two full floors of 8, so its label is `2-1`. The mess gives a rebate from 4 days on, so 4 days bring 120 off and 3 days nothing. The fine stops at 50.

## Understand The Problem

- `label` and `sameFloor` both read the rooms on a floor, and nothing else reads them.
- The mess bill reads three numbers of its own, the fine two.
- Each hostel gets one object of each class.

> **Note:** Things in a class that change together and are used together are called cohesive.

## Coming Up With The Solution

### Example 1: two buildings side by side

One building has 6 rooms on a floor, the other 5. Room 6 is `0-6` in the first and `1-1` in the second. Asked again, the first still says `0-6`.

**Why this example?** The same question gets two right answers, so the number must live in the object.

### Brute force

Keep the functions and give each of them all its numbers at every call. The answers are right, but every caller has to know which seven numbers go where, and a mixed-up order is not noticed.

### Optimal

Write beside each function the numbers it reads. Three groups appear, and each becomes a class. The constructor takes the numbers once; the methods take only what changes from question to question. A second hostel is then only a second set of objects.

```text
  before:  HostelUtils   roomLabel, sameFloor, messBill, lateFine
                         and every number of one hostel

  after:   RoomPlan           MessPlan            LateFine
           perFloor           rate, rebate,       perDay, cap
                              least
           label(room)        bill(days,          fine(days)
           sameFloor(a, b)         absent)

  a hostel = one object of each; ten hostels = ten of each
```

## Writing The Solution

Make one `RoomPlan`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a question and the extra space is O(1) for an object.

Common mistake: Moving the functions but leaving the numbers static. The classes look tidy, yet the hostel made last decides for all of them.

**A class is good when its methods need the same data.**

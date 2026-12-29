## Problem

**Keep seats for a few minutes, sell them once, and take money only when the sale can happen.**

```text
Input                    Output
10                       yes
new 10                   1
show eve                 4
seats eve silver 150 3   1
seats eve gold 300 2     till ravi 450 yes
wallet ravi 500          ok
hold eve ravi 5 2 3 4    0
pay 1 9                  5
hold eve asha 9 2 4 5    paid
free eve gold 9
pay 1 10
```

The hold on seats 3 and 4 costs 150 + 300. It is paid at minute 9, so seat 4 is gone for Asha, and paying again answers `paid` without the till.

## Understand The Problem

- A hold is open, paid or released, and an open one also has an end.
- A seat is free when its last hold no longer counts.
- The till is somebody else's object; each call moves real money.

> **Note:** "Run out" is not a state you must write down. It follows from the state and the time.

## Coming Up With The Solution

### Example 1: a hold of 4 minutes

Asha holds seat 1 at minute 20 for 4 minutes. At 23 Ravi is refused. At 24 the seat is free and he gets it. Asha pays at 25: her own hold is over, so the till is not asked, and the seat is not hers.

**Why this example?** Nobody did anything at minute 24, and yet the seat changed.

### Brute force

Write free, held or sold on each seat and walk over all holds before every call to clear the old ones. It works until one method forgets the walk.

### Optimal

`Hold` answers `isOpen(now)` and `blocks(now)`. A seat only points to its last hold. `Cinema` checks all seats before it takes one, and in `pay` it asks the till last, after `unknown`, `paid` and `over`.

```text
  «interface»
     Till <------------- Cinema ------------> Show
  charge(who, amount)   hold, pay      0..*   its seats: kind, price
     ^                  release, free         isFree, price, take
     |                    |                     |
  the program's           | 0..*                | a seat's last one
  (writes calls down)     +-------> Hold <------+
                             who, seats, until, state
                             isOpen(now), blocks(now)
```

## Writing The Solution

Make one `Cinema`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k) to hold or pay, O(s) to list s seats and the extra space is O(seats + all held seats).

Common mistake: Charging first and looking at the hold afterwards. The customer has paid, the answer is `over`, and somebody must give the money back.

**Do what cannot be undone last, after every check has passed.**

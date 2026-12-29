## Problem

**Add chargers and passes, and keep the tariff in one place.**

```text
Input                     Output
14                        2
park 3 20 5 1 1           1
minutes card 100          0
give red card             3
enter red plain 0         yes
enter blue electric 10    no
enter green electric 10   -
enter white plain 20      20
charge blue 6             70
charge red 6              90
free                      -1
leave red 130
fee blue 130
leave blue 131
leave blue 131
```

The pass of `red` covers 100 of 130 minutes, so one hour is paid. `blue` has no pass and pays hours and units.

## Understand The Problem

- The old code writes the tariff twice, in `fee` and in `leave`. Let `leave` call `fee`, and the new rules go into one method.
- Which slot a car gets is the car park's work. What a stay costs in minutes is the work of the pass.
- A pass belongs to a car, not to a stay. So the car park keeps it by plate and looks it up when the fee is asked.

> **Note:** A question should not change the answer to the next question.

## Coming Up With The Solution

### Example 1: two brothers with one pass at a market

The pass holds 150 minutes, an hour costs 10. The first brother asks at 100 minutes and hears 0. He leaves at 110 and pays 0, and 40 minutes are left. The second leaves after 120 minutes, so 80 are to be paid: 2 started hours, 20 rupees.

**Why this example?** The question at 100 used nothing up, and both cars held the same object.

### Brute force

Put a period and a balance into every car, with an `if` for each in `fee` and in `leave`. Two cars then have two balances, and `FreeStays` has no field at all.

### Optimal

`Pass` has a question, `minutesToPay`, and an event, `stayed`. `fee` only asks. `leave` asks through `fee`, tells the pass once and frees the slot. The pass does not know the rate, and the car park does not know the kind of pass.

```text
   CarPark ------------> Stay (slot, since, units)   one a car inside
   enter, charge
   fee, leave, free
      |  plate -> pass
      v
   «interface» Pass
      minutesToPay(from, to)   asks, changes nothing
      stayed(from, to)         tells, once a stay
      ^           ^            ^
   PeriodPass  MinutesPass  FreeStays (the program's)
```

## Writing The Solution

Make one `CarPark`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(slots) for a command and the extra space is O(slots + cars).

Common mistake: Taking the prepaid minutes off inside `minutesToPay`. It looks right while every car only leaves. The first driver who asks before leaving has paid with minutes he did not use.

**Keep asking and changing in two methods.**

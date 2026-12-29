## Problem

**Put each weekday's hours on its constant, and let every shop add its own holidays.**

```text
Input                Output
9                    9 14 5 THU
day WED              62
new tailor           yes
week tailor          18
open tailor WED 13   34
wait tailor WED 15   51
wait tailor SAT 23   42
holiday tailor THU
week tailor
wait tailor WED 15
```

WED closes at 14, so at 15 the shop waits 9 hours to midnight and 9 more: 18. When THU becomes a holiday, a whole day of 24 is added: 42.

## Understand The Problem

- A constant of an enum is an object. It can carry data and have methods, like any other.
- There is one `MON` for the whole program. What is written on it is seen by everybody.
- `closes` is the first hour that is shut again, so `closes - opens` is the number of open hours, also for SUN.

> **Note:** Equal hours do not make equal days: MON and TUE are two constants with the same data.

## Coming Up With The Solution

### Example 1: a cycle shop

Its holiday is FRI. On THU at 21 it is shut. FRI is a holiday, and SAT opens at 10: 3 hours of THU, 24 of FRI and 10 of SAT make 37.

**Why this example?** The wait passes over a day that is open for the market and shut for this shop.

### Brute force

Write a `switch` over the days in each method. It works, but the hours of WED are then spread over several places, and a new timing changes them all.

### Optimal

Give the constant its two hours when it is built. `hoursOpen` and `isOpenAt` then need no question about the day. A shop keeps a set of holidays and passes the rest on to `Day`. For the wait it goes on hour by hour, and gives up after a full week and a day.

```text
   Shop -----------------------> «enum» Day
   - holidays: set of Day  0..*  MON(9, 20) ... SUN(0, 0)
   + holiday(day)                - opens, closes
   + isOpen(day, hour)           + opens(), closes()
   + hoursAWeek()                + hoursOpen(), isOpenAt(hour)
   + waitFrom(day, hour)         + next()
```

## Writing The Solution

Make one `Day`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a call and the extra space is O(1).

Common mistake: Marking the holiday on the day itself, for example by setting its hours to 0. One shop's holiday then shuts the whole market.

**What is true for everyone belongs on the constant, what is true for one belongs in the object.**

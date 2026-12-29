## Problem

**Keep only the rule of sending in the service, and take time, sender and store from outside.**

```text
Input                  Output
7                      1
remind ravi 5 tea      2
remind meena 10 fees   ravi tea ok
wait 5                 1
tick                   0
tick                   yes
cancel 2               no
cancel 1
```

The tea reminder is due at 5 and arrives. The second tick has nothing, reminder 2 can still be cancelled, and reminder 1 is gone.

## Understand The Problem

- The clock is asked in `remind` and once in `tick`. Its answer is never kept in a field.
- The store owns the list, so a new service sees everything that waits.
- `send` may say no. Only its answer decides whether a reminder leaves the store.

> **Note:** The program can now set the time and switch a phone off. That is why handing parts in makes a class easy to test.

## Coming Up With The Solution

### Example 1: a hostel warden's morning calls

Two reminders, id 1 due at 8 and id 2 due at 6. At minute 9 a tick sends 2, then 1. The phone of 1 is off, so it stays, and the tick returns 1. The next tick tries only 1.

**Why this example?** It shows both the order and what happens to a failed one.

### Brute force

Count minutes and keep the list inside the service. It passes a quiet day. It loses all at a restart, and no test can jump to the next morning.

### Optimal

Three fields for three interfaces. `tick` takes `now` once, picks what is due, sorts by due and id, sends, and removes only what arrived. Nothing about phones or tables is left in the class.

```text
                     ReminderService
                  remind, cancel, tick
                 /         |          \
                v          v           v
      «interface»     «interface»    «interface»
         Clock           Sender      ReminderStore
         now()         send(...)     add, waiting, remove
           ^               ^               ^
           |               |               |
      HandClock          Phones        ListStore
                (all three the program's)
```

## Writing The Solution

Make one `ReminderService`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r log r) for a tick and the extra space is O(r).

Common mistake: Reading `clock.now()` in the constructor, or again and again inside the loop. The first freezes the time, the second mixes two moments in one tick.

**Time is an outside thing too, so hand it in.**

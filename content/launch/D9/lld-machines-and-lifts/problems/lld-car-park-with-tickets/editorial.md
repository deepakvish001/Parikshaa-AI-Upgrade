## Problem

**Model levels, tickets and fees so that each fact is kept where it belongs.**

```text
Input            Output
9                1
at north         1
level 1 2 0      2
park p1 car 0    0
park p2 car 10   1 car
park p3 car 20   40
where p2         1
leave 1 61       -1
free car
leave 1 90
```

Cars 1 and 2 fill the level, so the third gets 0. Car 1 leaves after 61 minutes and pays two hours, 40. Its ticket is gone after that.

## Understand The Problem

- The vehicle has a size and the spot has a size. They can differ, so the ticket keeps both.
- A refused vehicle uses no ticket number.
- A closed level keeps its own count of free spots; it is only left out when somebody asks.

> **Note:** The fee is a rule that changes often, so it is a separate object behind `FeeRule`.

## Coming Up With The Solution

### Example 1: a festival evening

A bike comes at minute 0 under 10 an hour. No bike spot is free, so it stands in a car spot. At minute 30 the owner sets a flat 40 for the evening. The bike leaves at minute 70: two started hours, 20. A bike that comes after minute 30 pays 40.

**Why this example?** It shows both traps at once: the size of the spot and the rule of today do not matter.

### Brute force

Keep one list of vehicles and one current rule, and work everything out at the exit from what is true then. As soon as the rule or the rates change, vehicles inside pay something nobody told them.

### Optimal

The ticket is a small object that remembers everything about the arrival: size, spot, level, minute and rule. `leave` needs only the ticket and the clock. `HourlyFee` copies its rates, so it never changes after it is made, and many tickets can share it safely. `park` goes through sizes first and levels second.

```text
     CarPark --------------------> «interface» FeeRule
     park, leave, where, free      fee(size, minutes)
      |            |                 ^     ^      ^
      | 0..*       | 0..*            |     |      |
    Level        Ticket -------------+  HourlyFee FlatFee
  free spots   vehicle size, spot,               (the program's)
  open or not  minute, its rule
```

## Writing The Solution

Make one `CarPark`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(L) for park and free, O(1) for the rest and the extra space is O(v + L).

Common mistake: Storing the map of rates you were given. It works until the program changes that map for its next rule, and then every old ticket gets a new price.

**Write on the ticket what was true at the entrance; do not work it out again at the exit.**

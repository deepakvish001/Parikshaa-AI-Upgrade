## Problem

**Let a hub work with vehicles of every kind by asking each one only for its capabilities.**

```text
Input           Output
8               in
bus red 3       in
truck big 100   2
arrive red      0
arrive big      red
people 5        big
goods 60
can board
can load
```

The bus has 3 seats, so 2 people are left. The truck takes the goods. `can board` names the bus although it is full, because a capability is not the same as free room.

## Understand The Problem

- `Vehicle` holds only what is true for all: a name. Everything else is a small interface.
- A vehicle returns what it took. The hub never works that number out, so a boat with pairs is no special case.
- In the van two capabilities touch the same places, so one number must serve both.

> **Note:** `isinstance` with an interface looks like the mistake of the earlier problems. The difference is what is asked: a promise, not a class.

## Coming Up With The Solution

### Example 1: a wet evening

A van with 2 places stands before a boat with 6 seats. 25 kilos fill both places of the van. Then 5 people come. The van is asked and takes 0, the boat is offered 5 and takes 4. One is left.

**Why this example?** The full van is still asked, and the boat takes fewer than it has room for.

### Brute force

Write into the hub which classes have seats, which carry goods and which charge. Every new vehicle then changes the hub in three places, and one place is soon forgotten.

### Optimal

Keep one list in the order of arrival. For a call, pick the vehicles that have the interface, offer what is left, subtract the answer and stop at 0. The three calls share this one walk, and `whoCan` uses the same choice.

```text
             Hub ------ 0..* ------> «interface» Vehicle: name
   arrive, leave, seatPeople,             ^
   loadGoods, givePower, whoCan           | every vehicle
                                          |
              Bus   Truck   Van    Boat (program's)   Cycle (program's)
  «Seats»      x             x      x
  «Cargo»            x       x
  «Charges»                  x      x
```

## Writing The Solution

Make one `Hub`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(v) for a call and the extra space is O(v).

Common mistake: Sorting each vehicle into one group when it arrives, with `if`, `else if`. A van belongs to three groups, and the first one that fits hides the other two.

**Ask what an object can do, not what it is called.**

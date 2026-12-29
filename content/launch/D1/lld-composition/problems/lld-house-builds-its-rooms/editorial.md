## Problem

**Write a house that makes its rooms, answers for them and ends them.**

```text
Input               Output
8                   yes
add a kitchen 3 4   yes
add a hall 5 6      no
add a hall 2 2      42
area a              30
enter a hall        standing
look                yes
remove a hall       gone
look
```

The kitchen has 12 and the hall 30, so the house has 42. The visitor's hall is the house's own object, so after `remove` the visitor sees it gone.

## Understand The Problem

- Nobody hands a finished room to the house. It gets a name and two numbers and calls the constructor itself.
- `room(name)` gives out the real room, so a room widened outside must count in `area()`.
- Two houses may both have a `hall`. Those are two rooms.

> **Note:** This is composition: the parts belong to one whole and live as long as it does.

## Coming Up With The Solution

### Example 1: a hut with one room

House `b` gets a store of 2 by 3 and has area 6. A visitor enters it. The house is pulled down, and the visitor sees `gone`. A new store of 1 by 1 gives area 1, and the visitor still sees `gone`.

**Why this example?** The name is the same, but the second store is another object.

### Brute force

Keep all rooms of all houses in one list with the house's name beside each. It can work, but every method must filter, and one forgotten filter mixes two houses.

### Optimal

Give each house its own private list. `addRoom` is the only place where a room is made. `removeRoom` and `pullDown` are the only places where one ends, and both call `pullDown()` on the room before they forget it. `area()` asks the rooms each time.

```text
   House  <*>--------------------> Room
   addRoom, room       0..*        area, widen
   area, removeRoom                pullDown, isStanding
   pullDown                          ^
                                     |  only looks
   makes and ends its rooms       Visitor (the program's)
```

## Writing The Solution

Make one `House`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r) for a command and the extra space is O(r).

Common mistake: Only emptying the list. The house looks right, but the room that somebody still holds says it is standing.

**Whoever makes the parts also ends them.**

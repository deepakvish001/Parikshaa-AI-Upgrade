## Problem

**Put seven questions between the screen and the game, and let the bag change behind them.**

```text
Input            Output
8                4
game hall 2 3    0
pick rope 4      hall 20 hp 0 foes
pick apple 5     rope 4, free 0
show             -
room cave        safe
link hall cave   yes
foe hall 6       yes
show             yes
                 hall 20 hp 1 foes
                 rope 4, free 0
                 cave
                 leave
```

Four ropes fill two pockets of size 3, so 0 apples fit. After the foe arrives the screen sees one foe, no shield and one exit: `leave`.

## Understand The Problem

- `GameView` lists what a screen wants to know, not how a game is built.
- A pocket holds one kind. So a kind with a count of n uses n divided by the size, rounded up.
- `exits()` and `items()` give a fresh list each time, because the caller may change it.

> **Note:** One object that answers for a whole group of parts is called a facade. It also keeps the Law of Demeter easy: the screen has only one neighbour.

## Coming Up With The Solution

### Example 1: a bag with 3 pockets of size 4

Pick 6 lamps: two pockets, one free. Pick 7 ropes: 4 fit. Drop 2 lamps: 4 lamps use one pocket, so one is free again. Now 4 more ropes fit.

**Why this example?** The free pocket appears although no pocket was touched by name; only a count changed.

### Brute force

Keep the digging screen and teach it pockets. Then the same rule stands in the game and in the screen, and a recorded game cannot be shown at all.

### Optimal

`Bag` keeps a count for each kind and works out the pockets from it. `Game` holds rooms, health and bag, and passes each question to the right part. `Screen` keeps the view and asks at every call, so it needs no update.

```text
   Screen ------- asks ------> «interface» GameView
   top, bag, doors, advice      place, health, foes, exits,
                                items, carried, freePockets
                                   ^               ^
                                   |               |
              commands ------->  Game          Recording
                                 |    |        (the program's)
                                 |    +-----> Bag
                                 |            add, removeOne, count
                                 +-> Room 1..*  (doors, foes)
```

## Writing The Solution

Make one `Screen`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k log k) for a screen with k kinds and exits and the extra space is O(k).

Common mistake: Letting the screen use the questions for three lines and look into the bag for the shield in the fourth. It works for real games, and fails with the first view that has no bag.

**Show a few questions and hide the parts.**

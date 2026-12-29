## Problem

**Model drinks that can be built from other drinks, and a machine whose stock is always in order.**

```text
Input                          Output
11                             14
new 20 5                       20
drink latte 2 milk 6 beans 3   2
refill milk 14                 ok
refill beans 30                low milk 2 cups 0
cups latte                     ok
make latte                     short
make latte                     milk
make latte                     2
missing latte                  latte
left milk
menu
```

Milk goes 14, 8, 2. The second cup crosses the level 5, so there is one message. The third cup is short and takes nothing.

## Understand The Problem

- A drink answers two questions, its name and its needs. The machine asks nothing else.
- An extra holds another drink and adds to its answer, so extras can be put on extras.
- The watcher hears about the crossing, not about every low cup.

> **Note:** An extra on a drink is again a drink. That is why neither the machine nor `DoubleDrink` needs a special case.

## Coming Up With The Solution

### Example 1: ginger chai at a stall

Chai needs 4 water, and the extra adds 1 ginger. Tanks: water 10, ginger 1, low level 5. After one cup water is 6 and ginger 0. Water did not fall below 5, and ginger was below it before, so nobody is told. The next cup is short of ginger, and water stays 6.

**Why this example?** It shows that only a crossing is told and that a short cup takes nothing.

### Brute force

Put a table of recipes into the machine, with a column for each extra. Two extras, a double, a double with an extra: every mix becomes a new row, and a drink written by somebody else has no row at all.

### Optimal

Each kind of drink is a small class behind `Drink`. `make` has three steps that do not mix: check all, take all, tell. So a refused cup changes nothing, and the watcher always meets a machine that is in order.

```text
   Watcher <------ CoffeeMachine -------> «interface» Drink
  low(i, left)     tanks, menu     0..*    name, needs
                                          ^     ^     ^
                                          |     |     |
                                BaseDrink | WithExtra | DoubleDrink
                                own map   |     |     | (the program's)
                                          |     v
                                          +-- a Drink inside
```

## Writing The Solution

Make one `CoffeeMachine`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k log k) for a cup and the extra space is O(d · k).

Common mistake: Returning the drink's own map from `needs()`. The caller adds sugar or doubles it, and the plain recipe grows with every question.

**Finish your own change before you call anybody else's code.**

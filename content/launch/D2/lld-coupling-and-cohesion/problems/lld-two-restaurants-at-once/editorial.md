## Problem

**Let several restaurants run at once, each with the menu, the kitchen and the till it was given.**

```text
Input             Output
17                ok
menu m            ok
price m poha 30   full
price m chai 10   unknown
cashier t         4 poha
kitchen k m t 2   30
order k 4 poha    4 chai
order k 4 chai    -
order k 5 chai    40
order k 5 dosa    0
cook k            40
due t 4           0
cook k
cook k
pay t 4
due t 4
cash t
waiting k
```

The two waiting places are taken by table 4, so the order for table 5 is `full`. Poha and chai are charged as they are cooked, 30 and 10. The payment moves 40 into the cash.

## Understand The Problem

- A dish off the menu is `unknown`, even in a full kitchen: the menu is asked first.
- The price belongs to the order, so it waits in the queue with the dish.
- A kitchen knows its till only as a `Till`. It may be a cashier, a diary or something new.

> **Note:** To hand an object what it needs is called dependency injection. It needs no framework, only a constructor.

## Coming Up With The Solution

### Example 1: a food court with two kitchens and one cashier

The snack kitchen cooks a chai for 10 and the south kitchen a dosa for 60, both for table 7. Both charge the one cashier they were given, who now says 70. A third kitchen with its own cashier adds nothing to it.

**Why this example?** What is shared and what is not is decided by who is handed to whom.

### Brute force

Keep `Shared` and add the name of the restaurant to every key. The answers can be right, but all code still reaches into one global place, and each new field needs the same care.

### Optimal

Ask who owns each field. Prices go to `Menu`, dues and cash to `Cashier`, waiting dishes to `Kitchen`. The kitchen needs the other two, so it receives them. The code that makes the objects wires them, and nothing else knows how many restaurants there are.

```text
  before:  Menu, Kitchen, Cashier ----> Shared (static, one for all)

  after:                 Kitchen
                 order, cookNext, cancel, waiting
                  |  size, waiting dishes   |
        asks for a price                 charges a table
                  v                         v
                Menu                  «interface» Till
        setPrice, remove, price       charge(table, rupees)
                                        ^            ^
                                     Cashier       Diary
                              due, pay, cash     (the program's)
```

## Writing The Solution

Make one `Kitchen`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for most calls, O(w) for a cancel with w dishes waiting and the extra space is O(w).

Common mistake: Letting the kitchen create its own cashier or copy the menu. The globals are gone, but the kitchen can no longer share a till or see a new price.

**Pass what is needed, and no object has to know how many others exist.**

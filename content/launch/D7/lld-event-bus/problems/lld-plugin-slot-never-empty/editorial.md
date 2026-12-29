## Problem

**Make "no plug-in" an ordinary plug-in, so that the till has only one way to work.**

```text
Input          Output
6              none
off rakhi 20   rakhi 80
till           80
sell 1 100     rakhi 0
sell 1 15      0
who            rakhi
takings 1      80
```

20 come off 100, and off 15 only 15 can come, so the takings are 80.

## Understand The Problem

- "Nothing" depends on the question: for a price it is the same price, not 0.
- `null` may knock at the slot, but it never gets past it.
- What is taken out goes to the caller, and something real stays behind.

> **Note:** This is called a null object: it stands where nothing stands and answers politely.

## Coming Up With The Solution

### Example 1: a stall with a one-day offer

The offer halves the price and ends with its first sale. For 60 the till keeps the offer in a variable, gets 30 and tells the offer about 30, though the slot already holds `none`. The next 60 is paid in full.

**Why this example?** The plug-in changes in the middle of a sale, where a second look at the slot goes wrong.

### Brute force

Let the slot be `null` and check before each use. Three checks today, and every new method of `Plugin` needs one more. The one that is forgotten crashes in the shop, on the day without an offer.

### Optimal

`NoPlugin` holds the behaviour of "none", `Slot` promises that something is always there, and `take` is simply `put(null)`, so one place keeps the promise. `Till` holds the slot, not the plug-in, and looks once for each sale.

```text
   Till  ------->  Slot  ------------->  «interface»
  sell       many  put, take    always     Plugin
  takings    to 1  current      one      name, change, told
                                          ^     ^     ^
                                          |     |     |
                                  NoPlugin     Off   Half
                                  "none"       (the program's)
```

## Writing The Solution

Make one `Slot`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a command and the extra space is O(tills).

Common mistake: Returning 0 from the empty plug-in's `change`, because 0 looks like nothing. Then goods without an offer are free.

**Give "nothing" a class of its own, and the ifs disappear.**

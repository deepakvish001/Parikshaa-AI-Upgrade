## Problem

**Keep a few saves of any game, without the shelf knowing what a game is made of.**

```text
Input       Output
9 2         saved
pick lamp   saved
save cave   saved
earn 5      fort lake
save fort   yes
save lake   5 lamp
slots       no
load fort
hero
load cave
```

The third save needs a place, so the oldest slot `cave` goes. `fort` was saved with 5 coins and a lamp.

## Understand The Problem

- There are two separate jobs: `Hero` knows what a save holds, `SaveShelf` knows which saves stay.
- `Memo` has no methods on purpose. The shelf cannot read it even if it wants to.
- `locked` and `full` are decided before the game is asked for anything.

> **Note:** In the memento pattern the shelf is called the caretaker, and the game the originator.

## Coming Up With The Solution

### Example 1: a shelf with two slots

Save `x`, save `y`, save `x` again: the order is now `y x`. Lock `y` and save `z`: `y` may not go, so `x` is emptied and the order is `y z`.

**Why this example?** One short run shows both rules, the new age of a replaced slot and the lock.

### Brute force

Let the shelf store coins and bag of the hero. It needs a second shelf for the race, a third for the next game, and each has the limit and the locks written again.

### Optimal

Each game makes its own memo class with copies inside. The shelf keeps memos in the order of saving. A replaced slot leaves its place and joins the end; at the limit the first unlocked slot goes. Only then does it call `game.save()`.

```text
  «interface»                                 «interface»
     Game  <------- asks save, load -------   SaveShelf(limit)
  save, load                                  save, load, lock
   ^      ^                                   unlock, slots
   |      |                                      |
  Hero   Race (the program's)                    | 0..limit
   |                                             v
   |  makes and reads                        «interface»
   +-----------> HeroMemo ---------------->     Memo
                 coins, copied bag            (no methods)
```

## Writing The Solution

Make one `SaveShelf`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(limit) for a command, and O(b) to copy a bag of b items and the extra space is O(limit) saves.

Common mistake: Storing the game itself, or its live bag, in the slot. Then every slot shows the game as it is now, and loading brings nothing back.

**The game decides what is saved, the shelf decides how long it stays.**

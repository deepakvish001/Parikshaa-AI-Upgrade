## Problem

**Reduce a price book to the three operations that the program uses, and write one line for each real change.**

```text
Input         Output
5             10
set tea 10    yes
set milk 30   set tea 10, set milk 30, remove tea
get tea
remove tea
log
```

Two prices are set and one name is removed: three changes, three lines. Reading a price is not a change.

## Understand The Problem

- The callers decide what is needed. Here they are all in front of you: `set`, `get` and `remove`.
- The sync queue had no reader, but it cost a line on the disk for every change.
- The book writes on the disk it was given, so two books never mix.

> **Note:** This rule has a name, YAGNI: you are not going to need it. Write a feature when somebody needs it, not before.

## Coming Up With The Solution

### Example 1: a paper shop with two books

In shop `a`, `pen` is set to 4, then to 4 again, then to 7. The disk holds `set pen 4` and `set pen 7`. In shop `b` a call to remove `pen` answers `no` and writes nothing.

**Why this example?** It shows both quiet cases: the same price again, and a name that is not there.

### Brute force

Keep all the old methods and add a switch that turns the queue off. The output becomes right, but now the class has the unused features and also a switch to test.

### Optimal

Delete the import, the sync and the hooks, then the fields that only they used. What stays is one map and one disk. Now the new rule is easy to place: each method first asks the map if anything changes, and only then writes.

```text
   Program (two shops)
      |  set, get, remove
      v
  PriceBook ------------> «interface» Disk
  prices: name -> price         write(line)
                                   ^
                                   |
                            LogDisk (the program's)
```

## Writing The Solution

Make one `PriceBook`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a call and the extra space is O(n).

Common mistake: Keeping code "because we may need it later". Later the need looks different, and until then everybody pays for a guess.

**The cheapest code to change is the code that is not there.**

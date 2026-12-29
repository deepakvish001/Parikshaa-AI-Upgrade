## Problem

**Build two stores with the same behaviour and one test that can tell a good store from a bad one.**

```text
Input          Output
9              55
save zoya 40   asha zoya
save asha 15   no
save zoya 55   3 + zoya 55
find zoya      ok
names          replace
remove ravi
lines
check map
check old
```

Both stores answer alike, so each answer is printed once. The log has a line for each save and none for the failed removal.

## Understand The Problem

- The caller only knows `MemberRepository`; which store is behind it is decided where the program is put together.
- The log tells what happened, the map tells how things are now.
- `firstBroken` knows only the interface, so it can judge stores that nobody has written yet.

> **Note:** This is a contract test: the promise of an interface, written as code. A store that breaks it cannot stand in for the others.

## Coming Up With The Solution

### Example 1: a member who pays and then leaves

The log holds a save of om with 9, a save of om with 2 and a removal of om. A new store plays them: 9, then 2, then gone, so it answers `-1`. A store that skips the removal answers 2, for somebody who has left.

**Why this example?** It shows that every line matters, in its order.

### Brute force

Read the whole log for each question. It is right, but with 2000 lines every small question reads them all.

### Optimal

Let `LogRepository` own a `MapRepository`. The constructor plays the log into it once. Afterwards every change goes to the map and the log. The rules of `find` and `names` then stand in one place. The contract test calls the interface and looks at what can be seen afterwards.

```text
                          «interface»
   RepositoryContract --> MemberRepository
   firstBroken            save, find, remove, names
                            ^         ^
                            |         |
                  MapRepository    LogRepository --> «interface»
                    ^                                Log
                    |                                append, lines
          Zero, Liar, Old, Keep, Adding
          (the program's faulty stores)
```

## Writing The Solution

Make one `LogRepository`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(log n) for a call, O(n) to open and the extra space is O(n).

Common mistake: A contract test that is too kind: it saves names that are in order already, or believes the answer of `remove` without looking. Bad stores pass it.

**Write the promise once as a test, and let every store prove it.**

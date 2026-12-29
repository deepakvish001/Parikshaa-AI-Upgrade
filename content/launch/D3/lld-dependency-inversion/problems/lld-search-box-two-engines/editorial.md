## Problem

**Shape one interface after the search box and fit two engines behind it.**

```text
Input                  Output
8                      chai kadak
page chai 2 tea milk   route9
page kadak 1 tea       -
page route9 1 bus      5
box index 3
type tea
type bus
type t
calls
```

Two pages have tea and one has bus. The index needs a lookup and a call for each title shown, 3 and 2, so 5. The one-letter word asks nobody.

## Understand The Problem

- `titles(word, limit)` carries the limit, because only the engine's class can save calls with it.
- Ids live in `IndexTitles`, groups of three in `ServerTitles`. The box has heard of neither.
- Remembering is the box's own rule, so it is written once and works for every engine.

> **Note:** Had the interface copied `WordIndex`, the server would have to invent ids. The one who uses an interface should own it.

## Coming Up With The Solution

### Example 1: a library with five pages on cricket

The limit is 4. `ServerTitles` gets three titles in group 0 and two in group 1. It stops, because that group was short, and gives the first four of the five.

**Why this example?** The loop ends for two reasons, and here both come true at the same moment.

### Brute force

Ask for everything and cut the list in the box. The titles are right. But with 300 pages on one word, `IndexTitles` makes 301 calls to show four.

### Optimal

Three small classes. Two know an engine each and turn its way of answering into titles, never fetching past the limit. The box keeps the source, the limit, the last word and its answer, and hands out copies.

```text
     SearchBox ---------> «interface» TitleSource
   type, switchTo         titles(word, limit)
                            ^          ^          ^
                            |          |          |
                    IndexTitles  ServerTitles  HouseTitles
                            |          |       (the program's)
                            v          v
                       WordIndex   PageServer
                  lookup, titleOf  query(word, page)
```

## Writing The Solution

Make one `SearchBox`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(limit) calls for a new word and the extra space is O(limit).

Common mistake: Returning the remembered list itself. The caller may change it, and the next time the box shows what the caller left over.

**The class that asks the question should shape the interface.**

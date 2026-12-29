## Problem

**Find a trip by walking the links between stations and lines.**

```text
Input            Output
8                yes
add red agra     yes
add red delhi    yes
add blue delhi   yes
add blue goa     red blue
route agra goa   delhi
reach agra 0     delhi goa
reach agra 1     red blue
lines delhi
```

`agra` knows only `red`. `red` stops at `delhi`, and `delhi` also knows `blue`, which stops at `goa`. Two lines mean one change.

## Understand The Problem

- `Line` alone changes the link, and tells the station.
- Changes are counted, so one step of the search is a line.
- The ticket is somebody else's rule: ask it for each line, on each call.

> **Note:** The planner has no fields. All it needs comes in with the call, so one planner can serve many maps.

## Coming Up With The Solution

### Example 1: borrowing a ladder through clubs in a colony

Uma is in the chess club and the music club. The chess club has Veer, the music club has Wasim. Veer is also in the yoga club, where Xena is, who owns the ladder. Uma asks chess, then music, then the clubs that their members bring: yoga. The way back is yoga, chess.

**Why this example?** Clubs were taken in the order of their names at each step, so the first club that has Xena gives the right way.

### Brute force

Try all orders of lines. With twelve lines that meet each other there are millions of trips.

### Optimal

Start with the valid lines of `start`, by name. Go through the found lines in order; each adds the new valid lines that meet it, by name, and is noted as the one before them. Lines come out by changes, and then by the names on the way. So the first one that stops at `end` is the answer. `reach` reads the same list up to its limit.

```text
   Station <--- 0..* ------- 0..* ---> Line
   name()                              name(), stations()
   lines()                             addStation, removeStation
      ^                                  ^
      |  walks the links                 | asks about
      |                                  |
   Planner -------- asks --------> «interface» Ticket
   route(start, end, ticket)           validOn(line)
   reach(start, changes, ticket)         ^
                                         |
                               BanList (the program's)
```

## Writing The Solution

Make one `Planner`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(S·L + L log L) for a question, S stops on all lines, L lines and the extra space is O(L).

Common mistake: Remembering trips in the planner. A line loses a station, a ticket changes, another map has the same names, and the old answer is wrong.

**When objects know their neighbours, the search needs only a place to start.**

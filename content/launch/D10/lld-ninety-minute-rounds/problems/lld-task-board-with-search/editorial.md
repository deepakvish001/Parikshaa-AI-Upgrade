## Problem

**Move tasks between limited columns, remember where they were, and search with any filter.**

```text
Input                          Output
12                             yes
column todo 3                  yes
column doing 1                 yes
add t1 todo 2 fix gate         yes
add t2 todo 3 paint the hall   yes
add t3 todo 2 fix lamp         yes
move t3 doing                  t1 t3
word a fix                     t1
in b todo                      todo doing
both c a b
search a
search c
history t3
```

Both `t1` and `t3` have the word `fix`. `Both` also wants the column `todo`, and `t3` has moved to `doing`, so one task is left.

## Understand The Problem

- A filter looks at the task of this moment, so a kept filter gives new answers after a move.
- A full column refuses, and a refused move leaves the task where it was.
- Lists that go out are copies.

> **Note:** In a round, ask early which searches will come. "Any" is the answer that decides the design.

## Coming Up With The Solution

### Example 1: a school fair with two columns

Column plan takes 2 tasks, column ready takes 1. Tasks p and r are in plan. p moves to ready. r wants to follow, ready is full, and r stays in plan. The history of p is plan, ready; the history of r is plan.

**Why this example?** One allowed and one refused move show what must change and what must not.

### Brute force

Give the board a method for each search: by word, by column, by both. With three questions there are already seven mixtures, and a filter from outside has no way in.

### Optimal

`Task` keeps its past, and its present column is simply the last entry. `Column` keeps its limit and answers whether it is full. `Filter` has one question, and `Both` is a filter made of two. So `search` is one line and never changes. A move checks first and changes afterwards.

```text
     «interface»
       Filter <-------------- TaskBoard
     matches(task)  search    add, move, tasks, history
      ^  ^  ^  ^                |              |
      |  |  |  |                | 0..*         | 0..*
      |  |  |  Longer         Column -------> Task
      |  |  |  (program's)    limit, order    id, title,
      |  |  Both --> 2 Filter                 past columns
      |  InColumn
    HasWord
```

## Writing The Solution

Make one `TaskBoard`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) for a search or a move, O(1) for the rest and the extra space is O(n).

Common mistake: Handing out the list inside. The caller adds one word to a history, and suddenly the task believes that it is in another column.

**Let the caller bring the question; the board only brings the tasks.**

## Problem

**Say for every row where it stopped, with stages that can be replaced one by one.**

```text
Input          Output
6              2 parse number
row 3 tea 40   3 parse columns
row x tea 10   saved 2 parse 2 check 0 save 0
row 7 tea      0 0 0
row 5 bus 90
run
sum
```

`x` is not a number and `7 tea` has two words, so both stop at `parse`. Rows 1 and 4 go through all the stages.

## Understand The Problem

- `columns` and `number` are about text, so only `RowParser` says them.
- `day` and `amount` are about rules, so only a `Check` says them.
- `refused` is what the importer says when the store answers false.
- The report hears of each row exactly once.

> **Note:** The order of the stages is a rule too, and it stands in one method of the importer.

## Coming Up With The Solution

### Example 1: a small shop's tea list

The check allows 100 rupees and the store has room for one. Row `2 tea 30` is saved. Row `40 tea 30` parses, and the check says `day`. Row `3 tea 500` gets `amount`. Row `4 tea 20` is good, but the store is full, so it is `save refused`.

**Why this example?** Three rows fail in two different stages, and none of them is unreadable text.

### Brute force

Keep one loop with a catch around it. It counts the bad rows well, but nobody can tell a typing mistake from a full store. A new rule or a new report changes the same loop.

### Optimal

Each stage answers one question and knows nothing of the next. The importer holds the four parts, asks them in order and stops a row at the first refusal. New checks, stores and reports come in through the constructor.

```text
                      Importer
                       run(rows)
      +----------+--------+---------+-----------+
      v          v                  v           v
  RowParser  «interface»      «interface»   «interface»
   parse       Check          ExpenseStore    Report
     |        problem            save       saved, failed
     v        ^     ^             ^           ^      ^
   Parsed     |     |             |           |      |
        LimitCheck BanCheck    RoomStore LineReport SumReport
                   (program)   (program)            (program)
```

## Writing The Solution

Make one `Importer`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) for a file and the extra space is O(n).

Common mistake: Checking the day in the parser because the number is just being read there. The error then has the wrong stage, and another check cannot allow what the parser has thrown away.

**An error belongs to the stage that knows why.**

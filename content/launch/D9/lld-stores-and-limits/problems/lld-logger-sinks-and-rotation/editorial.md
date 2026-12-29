## Problem

**Send each record to every target that wants it, in that target's look, and keep log files small.**

```text
Input                         Output
8                             1
file shop 25 1                > W low stock
attach a console short info   2
attach a shop plain debug     > I bus late
log a debug gate open         2
log a warn low stock          0
log a info bus late           warn: low stock
log b warn low stock          info: bus late
files shop
```

`debug` goes to the file only. Each line fills a file of its own, and with one old file kept, the first line is gone at the end.

## Understand The Problem

- Three questions, three owners: who wants it (`Logger`), how does it look (format), where does it go (sink).
- The least level belongs to the pair of sink and format, not to the sink: one file may have two.
- Rotation is the file's own business. The logger does not know that files can be full.

> **Note:** Parts that are swapped behind an interface are often called strategies. Here there are two kinds side by side.

## Coming Up With The Solution

### Example 1: a bus stand's log

A file has limit 9 and keeps 2. `W late` has 6 characters and goes into the first file. `I ok` has 4; 10 is above 9, so a second file starts. `I go` brings that one to 8, and it stays. The answer is two files, with one line and with two.

**Why this example?** It shows that only the size of the current file counts, and that the check comes before the line is added.

### Brute force

One method with an `if` for console or file and another for plain or short. Two of each make four cases, and the program's own sink fits none of them.

### Optimal

Keep a list of targets with sink, format and the place of the least level. `log` compares places and passes on. `RollingFile` first makes room if it must, then adds, and `files()` copies both the outer list and each inner one.

```text
                     Logger
                     attach, log
                        | 0..*
                        v
  «interface»        Target         «interface»
     Sink <--------- least -------> LineFormat
   write(line)                      format(level, text)
    ^      ^                         ^       ^       ^
    |      |                         |       |       |
 Rolling  Console               Plain-    Short-   CountFormat
 File     (program's)           Format    Format   (program's)
```

## Writing The Solution

Make one `Logger`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(t) for a log over t targets and the extra space is O(t + kept lines).

Common mistake: Copying only the outer list in `files()`. The caller still holds the real lists of lines, and one `clear` there empties the log.

**Give each decision one owner, and new kinds will need no change in the others.**

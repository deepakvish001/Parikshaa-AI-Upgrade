## Problem

**Show the same reports to readers and to writers, and give each side only its own methods.**

```text
Input                     Output
7                         ok
write asha sales good     ok
write ravi stock low      ok
write asha sales better   sales stock
titles                    good better
lines sales               ravi
by stock                  ok
erase ravi stock
```

`asha` writes two lines, `ravi` one. The reader is older than all of them and still shows everything, because it looks at the same reports.

## Understand The Problem

- An interface as a return type only hides the other methods. A separate object does not have them.
- The author belongs to the writer's face, not to the store. So many writers can work in turn.
- A list that goes out is a copy, otherwise it is a writer in disguise.

> **Note:** The two faces are small, live windows on one collection.

## Coming Up With The Solution

### Example 1: a school with two teachers

`neha` writes `trip` with the line `bus`. `omar` tries to add `food` and gets `false`. `neha` erases `trip`. Now `omar` writes `trip` with `food`, and `authorOf` answers `omar`.

**Why this example?** The same call of `omar` fails first and works later, only because the owner has changed.

### Brute force

Let `ReportStore` implement both interfaces and return itself. That is short. But one cast turns a reader into a writer, and the store has room for one author only, the last one who asked.

### Optimal

`ReaderFace` and `WriterFace` get the same collection of reports. `WriterFace` also keeps its author and compares it with the owner before each change. `ReportStore` only makes the faces. Nothing has to be kept in step, because there is one collection.

```text
  «interface»                          «interface»
  ReportReader                         ReportWriter
  titles, lines, authorOf              write, erase
       ^                                    ^
       |          makes     makes           |
  ReaderFace <------ ReportStore ----> WriterFace (author)
       |             reader, writer         |
       |                   |                |
       +------------> the reports <---------+
                   title: author, lines
```

## Writing The Solution

Make one `ReportStore`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a write, O(n) for a list and the extra space is O(n).

Common mistake: Copying the reports when a face is made. The reader is then a photo of that moment and never sees a later report.

**Give away the smallest face that does the job, and make it a real object.**

## Problem

**Choose, remove and report in separate classes, so that only the remover differs in a dry run.**

```text
Input           Output
7               a b c
rule 30 1       b a
file a 100 40   removed 2 freed 130 failed -
file b 30 90
file c 5 35
files
choose
dry
```

In age order the files are `b`, `a`, `c`. One file is kept from the end, and both others are at least 30 days old. The dry remover says `true` twice, so 100 and 30 are added.

## Understand The Problem

- The chooser answers a question. It changes neither the disk nor the list.
- The remover does the dangerous thing, one file at a time, and says how it went.
- The report belongs to one run and only adds up what it is told.

> **Note:** A dry run tells the truth because it walks the same path as the real one.

## Coming Up With The Solution

### Example 1: old backups on a shop's computer

Rule: 10 days, keep 1. Files: `mon` 12 days, `tue` 11 days, `wed` 10 days. In order they are `mon`, `tue`, `wed`. `wed` is kept though it is old enough. If `tue` is locked, one file is removed and `tue` stands under failed.

**Why this example?** It shows that keeping looks at the whole list, and that a failure does not end the run.

### Brute force

Leave the loop and add a flag `dry`. Now one method holds the age rule, the deleting, the counting and an `if` before each step. A test of the age rule needs a disk, and one forgotten `if` deletes files in a dry run.

### Optimal

`LogChooser` sorts a copy, cuts off the youngest and filters by age. `LogCleaner` makes a new report, hands each file to the remover and writes the answer down. `DryRemover` is one line. The cleaner cannot even tell which remover it has, so the two runs cannot drift apart.

```text
  LogChooser <------- LogCleaner -------> CleanReport
  choose(files)  has  run(files,   makes  text
                         remover)
                           |
                           v uses
                       «interface»
                         Remover
                       remove(file)
                        ^       ^
                        |       |
               DryRemover     DiskRemover (the program's)
```

## Writing The Solution

Make one `LogCleaner`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(f log f) for a run, f files and the extra space is O(f).

Common mistake: Writing the report from the plan and not from the answers. It looks right until the first locked file, and then it claims space that nobody freed.

**Separate deciding from doing, and the rehearsal comes for free.**

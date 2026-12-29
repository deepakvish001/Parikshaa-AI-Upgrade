## Problem

**Save texts on a drive with a class that has only the two options its callers use, and never lose a file that must stay.**

```text
Input                  Output
5                      home/list
saver s home keep      home/list-2
save s list tea        two eggs
save s list two eggs   2
read home/list-2
writes
```

`home/list` is taken after the first save. The saver keeps old files, so it tries `home/list-2`, finds it free and writes there.

## Understand The Problem

- An option nobody sets is not an option. It is a fixed value with extra steps.
- The defaults are part of the contract: `docs`, and replacing.
- The drive is shared, so the saver must not trust its own memory.

> **Note:** Eight options that are on or off already make 256 combinations. Nobody had ever tested them.

## Coming Up With The Solution

### Example 1: one saver that keeps old files in `fees`

`fees/june` and `fees/june-2` exist. Saving `june` asks for `june`, `june-2` and `june-3`, and writes `fees/june-3`. Then the program deletes `fees/june-2`. The next save of `june` writes `fees/june-2` again.

**Why this example?** The gap is filled, which only the drive can know.

### Brute force

Add the search for a free name to the class as it is. Then you must decide where the ending goes and what a backup of a numbered file is called. These are questions no caller has.

### Optimal

First put the fixed values in: an empty header adds nothing, one copy is a plain write, no backup is no code. Eight options disappear. Then the new rule is a loop of two lines: while the saver must keep files and the drive has this path, take the next number.

```text
  Program
    |  FileSaver(drive)
    |  FileSaver(drive, folder)
    |  FileSaver(drive, folder, replace)
    v
  FileSaver ----------> «interface» Drive
  folder = "docs"       has(path)
  replace = true        write(path, text)
  save(name, text)             ^
                               |
                      MemoryDrive (the program's)
```

## Writing The Solution

Make one `FileSaver`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k) for a save, k names tried and the extra space is O(1).

Common mistake: Counting the saves of each name inside the saver. It is right as long as one saver works alone and nobody deletes anything.

**Every option is a promise to keep, so make only the promises somebody asked for.**

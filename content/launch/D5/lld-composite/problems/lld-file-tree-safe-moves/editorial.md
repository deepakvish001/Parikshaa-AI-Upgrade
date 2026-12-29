## Problem

**Keep files and folders in one tree where every move is either done whole or not at all.**

```text
Input              Output
9                  ok
folder d1 home     ok
folder d2 docs     home/docs/notes
file f1 notes 30   30
move d2 d1         ok
move f1 d2         0
path f1
size d1
move f1 d1
size d2
```

The path is read from the outermost folder down. Moving the file out of `docs` changes the sizes of both folders without any extra work.

## Understand The Problem

- The node knows its folder, and the folder knows its nodes. Both must always say the same.
- A refused move changes nothing, also not the order in the old folder.
- Sizes are asked for, never stored, because a log may grow at any time.

> **Note:** This is the Composite pattern with a link upwards. The link makes `path()` and the loop check short.

## Coming Up With The Solution

### Example 1: a phone's storage

`photos` holds `trip`, and `trip` holds `goa`. To move `photos` into `goa`, walk up from `goa`: `goa`, `trip`, `photos`. The node itself was met, so the answer is `loop`.

**Why this example?** One step up shows only `trip`. The whole way must be walked.

### Brute force

Offer `add` and `remove` and trust the caller to use both. Someone forgets the `remove`, and one file lies in two folders. Or the `remove` is done and the `add` refused, and the file is gone.

### Optimal

Put the whole rule into `Node.moveTo`, so every kind of node has it, the program's `LogFile` too. It asks the three questions first and only then changes both folders and its own link. `size()` is left to each class; a folder adds up the answers.

```text
                 Node  <--------------------+
   name, path, moveTo(folder), size (own)   | 0..*
       ^          ^           ^             |
       |          |           |             |
     File       Folder     LogFile (the program's)
                  |                         |
                  +--- holds, names() ------+
```

## Writing The Solution

Make one `Folder`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(d + w) for a move and the extra space is O(n).

Common mistake: Checking only whether the target is the node itself. A folder then goes into its own grandchild, the tree becomes a ring, and `size()` never ends.

**Ask everything first, then change everything at once.**

## Problem

**For each path count the folders that did not exist before it.**

```text
Input      Output
3          2 1 2
lab/bio
lab/gas
dock/bio
```

The first path creates 2 folders, the second reuses lab and creates 1, and the third creates 2 because dock is new.

## Understand The Problem

- `lab/bio` contains the folders `lab` and `lab/bio`.
- Order matters: a folder is charged to the first path that needs it.
- A repeated path costs 0.

> **Note:** A path has at most 100 characters, so cutting out every beginning is cheap.

## Coming Up With The Solution

### Example 1: growing one branch

Take `m/n`, then `m/o/p`. The first creates `m` and `m/n`, so 2. The second finds `m` and creates `m/o` and `m/o/p`, so 2 again.

**Why this example?** It shows that a shared beginning is paid for only once.

### Brute force

Keep a list of folders and compare each new beginning with all of them. With many thousands of folders this becomes slow.

### Optimal

Walk along each path. Every time you meet `/`, or the end, you have one folder: the text so far. Look it up in a hash set; if it is missing, add it and count one.

## Writing The Solution

Read the input, call `newFolders`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:space-station-logbook-new-fold-run]]

The time complexity is O(total length · L) and the extra space is O(total length · L).

Common mistake: storing only the folder name. Then `dock/bio` looks like `lab/bio`.

**In a tree of paths a node is named by the whole way to it.**

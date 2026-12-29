## Problem

**Send every import through one `run`, with a step each kind must write and a hook it may write.**

```text
Input                      Output
2                          2 ravi:20 x:1 closed-2
pair 3 ravi=20 mina= x=1   2 bus7 bus7 closed-2
plain 2 bus7 bus7
```

The row `mina=` has no value, so the pair kind saves two of its three rows. The plain kind saves both rows, although they are equal.

## Understand The Problem

- `parse` must be written, because no answer fits every format.
- `change` may be written. Its default gives the record back, so most kinds never mention it.
- `saved` counts one run, so it is a variable of `run` and not a field.

> **Note:** The kinds never call `run` from inside. `run` calls them.

## Coming Up With The Solution

### Example 1: a school that imports its marks

A kind built on `PairImporter` hides the names: its `change` returns `someone`. The rows `asha=71 blank` go in. The first parses, is changed and saved. The second is bad, so the hook never sees it. The store gets `someone` and `closed-1`.

**Why this example?** The new kind wrote one short method and still got parsing, saving, counting and closing.

### Brute force

Let each kind write its own `run`. Three loops look harmless. Then the store needs `close`, two of the loops get it, and the third leaves the store open.

### Optimal

The loop, the checks, the count and the closing are the same for all, so they stand once in `Importer`. The difference between formats is one open method. The rare wish to change a record is a hook with a default, so it costs nothing to those who do not need it.

```text
     Importer «abstract» ----------> «interface» Store
     run(rows)       fixed           save(record)
     parse(row)      must be written close(saved)
     change(record)  hook, optional
       ^          ^           ^
       |          |           |
     Plain       Pair      First (the program's)
     Importer    Importer
       ^          ^
     Once       Tagged  (the program's, with a change)
```

## Writing The Solution

Make one `Importer`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k) for a run and the extra space is O(1).

Common mistake: Writing `run` again in `PairImporter` because it seems quicker. Your own kinds still pass. A kind built on it writes `change`, and nobody calls it.

**Leave open what every kind must say, and give a harmless default to what only some want to say.**

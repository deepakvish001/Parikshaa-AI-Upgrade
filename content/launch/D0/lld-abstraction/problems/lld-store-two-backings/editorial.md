## Problem

**Write one store twice, in memory and on a file that only grows, with the same answers.**

```text
Input             Output
6                 true
put theme dark    true
put lang hindi    false
put theme light   light
get theme none    lang theme
keys              3 put theme light
file
```

Two keys are new and one value is replaced. The file has a line for each of the three `put` calls, while the stores hold only two keys.

## Understand The Problem

- `Store` fixes the unusual cases too: a missing key, a second remove, a replaced value.
- The caller chooses the fallback, so no value has the secret meaning "not there".
- The lines are the history. What is stored now follows from reading them in order.

> **Note:** A file that only takes new lines is called a log, and reading it again is a replay.

## Coming Up With The Solution

### Example 1: the settings of a phone

`put mode on`, `put mode off`, `remove mode`, `put font big` make four lines. A new store reads them: `mode` is on, then off, then gone, and `font` is big. It holds one key, and the file still has four lines.

**Why this example?** It shows a store that is made again without a new line.

### Brute force

Search the file from its end for every question. The answers are right, but each one reads all lines, and the rule for a missing key is easily written a little differently than in memory.

### Optimal

`MemoryStore` keeps a map and the rules. `FileStore` has a `MemoryStore` inside, fills it once from the lines, and adds a line for each change. The rules for missing keys then stand in one place, so the two cannot drift apart.

```text
                «interface»
                   Store
        put, get, remove, keys
             ^              ^
             |              |
       MemoryStore      FileStore -------> LineFile
       values           values             append, lines
                        (from the lines)
```

## Writing The Solution

Make one `Store`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for put, get and remove, O(k log k) for keys and the extra space is O(n).

Common mistake: Writing `drop` before looking if the key is there. The file store then says true where the memory says false, and its file grows for nothing. Another is to replay through its own `put`, which writes every line again.

**Two classes share a contract only if they agree on the unusual cases.**

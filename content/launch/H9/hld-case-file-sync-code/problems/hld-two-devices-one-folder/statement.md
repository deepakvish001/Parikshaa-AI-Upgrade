**Write a class `Folder`: the server that keeps one folder of survey files the same on several laptops, which work offline and sync later.**

A file's content is a list of block names, such as `["a1", "c7"]`, or `None` when the file is deleted. The folder has one counter, which starts at 0. Every stored change adds 1 to it, and the new number is the changed file's **version**. A file that was never stored counts as deleted, with version 0.

- `give(block)`: a block arrives. The server keeps it for good.
- `push(laptop, name, base, blocks)`: a laptop changed a file. `base` is the file's version that it started from. Go through the rules from the top and use only the first that fits:
  1. The server lacks some of `blocks`: change nothing, return `("need", missing)`. `missing` lists those names in the order of the file, each once. `None` needs no blocks: go on to rule 2.
  2. The file's content is `blocks` already: change nothing, return `("same", name, version)`.
  3. `base` is the file's present version, or its present version was stored by this same laptop, whatever `base` is: store `blocks`, return `("saved", name, version)` with the new version.
  4. From here on it is a conflict with another laptop. `blocks` is `None`: the edit on the server wins. Change nothing, return `("kept", name, version)`.
  5. The file is deleted on the server: the edit wins again. Store and return as in rule 3.
  6. Both are edits: keep both. The file stays as it is, and `blocks` go to a copy named `name~laptop~k`. `k` is the smallest number from 1 on for which that file was never stored or has exactly this content now. If it was never stored, store the copy. If it has this content, change nothing: the counter stays and `copy_version` is the version it has. Return `("copy", copy_name, copy_version)`. The name of a deleted copy is not used again.
- `changes(since)`: a list of `(version, name, blocks)`, one for each file whose version is above `since`, smallest version first. Deleted files are in it too, with `None`.

**In Java, C++ and JavaScript.**

- The content of a deleted file is `null` in Java and JavaScript and `nullopt` in C++ (`Blocks` is an `optional`).
- Java: `push` returns an `Answer`: `Answer.need(missing)` for rule 1, else for example `Answer.of("saved", name, version)`, with the word of the rule. C++: `{"need", "", 0, missing}`, else `{"saved", name, version}`.
- JavaScript: `push` returns `{ word: "need", missing }` for rule 1, else `{ word: "saved", name, version }`. For a copy, `name` and `version` are those of the copy, in every language.
- `changes` returns a list of `Change` with `version`, `name` and `blocks`; in JavaScript, objects `{ version, name, blocks }`.

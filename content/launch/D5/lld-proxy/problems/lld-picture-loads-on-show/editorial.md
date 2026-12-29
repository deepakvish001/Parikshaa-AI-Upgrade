## Problem

**Stand in for a picture and load its file at the first show only.**

```text
Input         Output
6             goa
file goa 40   goa 40
add goa       goa 40
name 1        goa
show 1
show 1
log
```

The first show asks the loader and gets 40. The second show uses the 40 that is kept, so the log holds goa once.

## Understand The Problem

- The album sees a `Picture`. It cannot tell a lazy one from a plain one.
- `name()` and `isReady()` can be answered without the file, so they must not load it.
- The loader may answer 0, and that is a real answer.

> **Note:** A stand-in with the same interface as the real thing is called a proxy. This one is a lazy, or virtual, proxy.

## Coming Up With The Solution

### Example 1: a school's sports day album

The files run (8 KB) and jump (0 KB) are on the disk and both are added. The log is empty. Showing jump twice gives `jump 0` twice and one load. run is never shown, so it is never loaded.

**Why this example?** It shows the two things to get right: no load for what is not shown, and one load for a file of size 0.

### Brute force

Load the file in the constructor. Every size is right, but opening an album of a thousand pictures now waits for a thousand files, although people may look at ten.

### Optimal

Keep the name and the loader in the object. Keep also a mark that says whether the file was loaded: an empty value or a boolean. `show()` checks the mark, loads if needed, and builds the text. The album and the loader stay as they were; the decision about when to load lives in one class.

```text
  Album ------> «interface» Picture
         0..*   name, show, isReady
                  ^            ^
                  |            |
            LazyPicture   PlainPicture (the program's)
                  |
                  | at the first show only
                  v
          «interface» Loader
              load(name)
```

## Writing The Solution

Make one `LazyPicture`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a call, with one load at the first show and the extra space is O(1).

Common mistake: Writing `if size == 0` to mean not loaded. For a file of size 0 it stays true for ever, and each show reads the disk again.

**Do costly work when it is first needed, and remember that you did it apart from what came out.**

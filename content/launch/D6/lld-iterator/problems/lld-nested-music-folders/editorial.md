## Problem

**Give the songs of a tree of folders one after another and open each part only when its turn comes.**

```text
Input              Output
9                  yes
song lib raag      raag sur taal dhun none
folder lib old
song old sur
folder old older
song older taal
song lib dhun
walk w lib
more w
next w 5
```

The walk gives `raag`, goes into `old` for `sur`, into `older` for `taal`, comes back out for `dhun`, and then has nothing left.

## Understand The Problem

- A song and a folder keep the same promise: `walk()`. That is the composite pattern, and it lets a folder hold anything.
- A walk is a second object, so many walks can go over one folder.
- An entry may turn out to be empty, and that is known only after it is opened. So `hasNext()` needs a loop, not one `if`.

> **Note:** Lazy means that the work is done when somebody asks, not when it becomes possible.

## Coming Up With The Solution

### Example 1: one song and two far folders

The library holds the song a, a far folder with no songs and a far folder with b. `next()` gives a and opens nothing. The next `hasNext()` opens the first far folder, finds nothing, opens the second and says yes. `next()` then gives b.

**Why this example?** It shows the only two moments that matter: when an entry is used up, and when it was empty from the start.

### Brute force

Collect all names in a list when the walk begins. That is short and in the right order. But a far folder of 1000 songs is read to the end for a listener who hears one song.

### Optimal

`FolderWalk` has a place and the current walk. While that walk has no song, it opens the entry at its place, or stops when no entry is left. `next()` asks `hasNext()` first and then the current walk. If the entry is a folder, its walk does the same one level down, so the open walks form the path to the song.

```text
      «interface» Entry  -- walk() -->  «interface» SongWalk
        ^      ^      ^                   hasNext, next
        |      |      |                      ^        ^
      Song  Folder  Remote                   |        |
               |    (the program's)     OneSongWalk  FolderWalk
               | 0..*                                 place
               v                                      current walk
             Entry                                       |
                                                         v
                                                      SongWalk
```

## Writing The Solution

Make one `Folder`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(d^2) for a song d folders deep, plus the entries passed over and the extra space is O(d) for a walk.

Common mistake: Opening the next entry straight after the last song of the one before, to be ready. The names are the same, but a listener who stops there has opened a folder for nothing.

**Keep the path to where you are, not a copy of where you could go.**

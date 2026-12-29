## Problem

**Let a program walk a playlist in three ways without seeing its list.**

```text
Input             Output
7                 raag sur rimjhim
add raag 5        raag rimjhim
add sur 3         raag rimjhim
add rimjhim 6     rimjhim sur raag
walk forward
walk long 5
take 2 letter r
walk backward
```

Forwards gives all three songs. `raag` and `rimjhim` have at least 5 minutes and also start with `r`. Backwards starts at `rimjhim`.

## Understand The Problem

- The playlist owns the songs; a walk owns only its place.
- `hasNext()` is a question. Asked twice, it must leave the walk standing before the same song.
- The filter is an object with one method, so the playlist need not know what is being filtered.

> **Note:** This is the iterator pattern: the way through a collection is an object of its own.

## Coming Up With The Solution

### Example 1: a short evening playlist

Take songs of 2, 7 and 1 minutes and ask for at least 5. The first `hasNext()` steps over the 2 and stops at the 7. A second one stays there. `next()` returns the 7. Then `hasNext()` steps over the 1, reaches the end and answers false.

**Why this example?** It shows why the walk must look ahead: after the 7 there is a song, but none to give.

### Brute force

Return a new list for every kind of walk. The answers are right, but each call copies up to 300 songs, also when only the first is wanted.

### Optimal

One class covers all three walks: a start, a step of 1 or -1 and a filter. Forwards and backwards use a filter that accepts everything. `hasNext()` moves over songs that do not count, and `next()` calls it first. The playlist only chooses the three values, so a new way to walk needs no change in the walk.

```text
   Playlist ----- makes -----> «interface» SongWalk
   add, forward,                 hasNext, next
   backward, matching                  ^
        |                              |
        | 0..*                    PlaylistWalk
        v                        place, step, filter
      Song                             |
   name, minutes                       v
        ^                      «interface» SongFilter
        +------ looks at ------  accepts(song)
                                       ^
                      AtLeast, StartsWith (the program's)
```

## Writing The Solution

Make one `Playlist`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a step, O(n) for a whole walk and the extra space is O(1) for a walk.

Common mistake: Calling `reverse()` on the playlist's list to go backwards. The first walk looks right, and every walk after it is turned round.

**Let the list keep the songs and let each walk keep its place.**

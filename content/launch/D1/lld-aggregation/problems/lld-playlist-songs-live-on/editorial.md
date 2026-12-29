## Problem

**Let many playlists share the same songs without owning them.**

```text
Input           Output
10              380
song tara 200   1
song megh 180   unknown
list road
add road tara
add road megh
length road
play tara
plays tara
drop road
length road
```

The length adds up 200 and 180. One direct play makes the count 1, and the deleted playlist is unknown to the program.

## Understand The Problem

- The library makes the songs. A playlist only receives them.
- The same object may sit on many playlists, even twice on one.
- The number of plays is a fact about the song, so the song keeps it.

> **Note:** This is aggregation: a whole that has parts, while the parts can live without it.

## Coming Up With The Solution

### Example 1: a school radio with one morning song

The song lasts 60 seconds and is on the lists `mon` and `tue`. Playing `mon` makes its count 1. `mon` is deleted. Playing `tue` makes it 2, because `tue` holds the same object.

**Why this example?** The count grows over two lists, and one of them is already gone.

### Brute force

Copy the title and the seconds into a new song inside `add`. All lengths are right. But every copy has a count of its own, and it disappears with its playlist.

### Optimal

Keep a list of the given objects and nothing else. `length()` asks each song for its seconds, `playAll()` tells each song to play. `Playlist` stays small, because it knows nothing of counting. Deleting it needs no extra work: only the list goes.

```text
  Library (the program's) ------------+
                                      | keeps
                                      v 0..*
  Playlist <>--------------------->  Song
  add, length, playAll      0..*     title, seconds
                                     play, plays

  <> aggregation: a playlist has songs,
     but does not make or end them
```

## Writing The Solution

Make one `Playlist`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(s) for a call and the extra space is O(s) for each playlist.

Common mistake: Making a new `Song` inside `Playlist`, or keeping the plays in the playlist. Then one song has several truths, and nobody knows which one is right.

**Hold what you were given, do not copy it, and do not end its life.**

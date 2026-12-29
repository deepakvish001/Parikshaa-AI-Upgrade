## Problem

**Play tracks of any format through one small interface, with a place for each player.**

```text
Input                 Output
7                     60 60
runs beat 60 3 64 1   2
load 1 beat           60 64
play 1 2              -
left 1                0
play 1 5
play 1 1
left 1
```

`60 3 64 1` means three seconds of 60 and one of 64. Two calls take these four notes, two at a time, although the second one asked for five.

## Understand The Problem

- `Track` promises two answers: how long, and which note at a given second.
- Pairs and steps are private matters of `RunTrack` and `StepTrack`.
- `noteAt` changes nothing in the track, so it may be asked in any order and by anybody.

> **Note:** Hiding a format so that it can change without its users is called information hiding.

## Coming Up With The Solution

### Example 1: two rooms, one song

The steps `50 1 1` make `50 51 52`. Room one plays two notes and is at place 2. Room two loads the same track and plays one: 50. Room one goes on with 52.

**Why this example?** If the track kept the place, loading it in room two would send room one back to the start.

### Brute force

Let `load` look at the class and unpack the notes itself. The player then knows the packing of every format. It works for three, and the program's `LoopTrack` stays silent.

### Optimal

Each track turns a second into a note in its own way. `Player` keeps the track and one number, the place. `play` asks for the notes from there up to the end or the count. A new format is one new class, and the player is not touched.

```text
           «interface»
              Track  <------------- Player
       seconds, noteAt     0..1     track, place
        ^    ^    ^    ^            load, play
        |    |    |    |            left, rewind
    Plain   Run  Step  LoopTrack
    Track  Track Track (the program's)
```

## Writing The Solution

Make one `Player`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k) to play k notes and the extra space is O(n).

Common mistake: Keeping the place in the track, or in a static field. One player works, and the first test passes. The second player moves the first one.

**Hide how it is stored, and keep each user's place with the user.**

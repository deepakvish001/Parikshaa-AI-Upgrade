## Problem

**Cut a clip so that both halves together look and sound exactly like the whole.**

```text
Input                 Output
11                    yes
clip intro 5          yes
clip talk 10          yes
steady music 2 8 30   no
put talk music        yes
put intro music       intro:0-5 talk:5-9 rest:9-15
split talk 4 rest     2-4
clips                 0-4
effects talk          30
effects rest          0
level 10
level 13
```

The music covers seconds 2 to 8 of `talk`. The cut at 4 leaves 2-4 in front and 0-4 in `rest`, and the levels on the timeline stay the same.

## Understand The Problem

- An effect counts in seconds of its clip. When a clip in front goes away, no effect has to change.
- After the cut there are two effects where there was one, so a boost on one half must not reach the other.
- The same effect object may be put on many clips. Each clip needs its own.

> **Note:** Whole, clip and effect are three levels: each one owns the level below and nothing else.

## Coming Up With The Solution

### Example 1: a fade cut in the middle

A clip of 6 seconds has a fade over 0-6 that starts at 4 and grows by 2. Cut at 2: the first piece is 0-2 from 4. The second is 0-4 and starts at 4 + 2 × 2 = 8.

**Why this example?** The sum before and after the cut is the same at every second.

### Brute force

Keep all effects in one list in timeline seconds and cut each kind with its own `if`. Then every removal shifts numbers, and an unknown kind cannot be cut.

### Optimal

`Clip` has a `cut` that asks every effect for its two pieces and drops the empty ones. `Fade.piece` starts at `levelAt` of its first second, and `Steady` is a fade with step 0. `addEffect` stores `piece(0, length)`, which is a copy made without knowing the class. The start of a clip is added up when asked.

```text
   Timeline <*>---------> Clip <*>--------> «interface» Effect
   addClip, addEffect 0..*  name     0..*   begin, end, levelAt
   split, boost, remove     length          raise
   levelAt, clips           cut(at)         piece(from, to)
   effects                                    ^     ^     ^
                                              |     |     |
                                          Steady  Fade  Blink
                                                (the program's)
   split "a" at 4:
   a |--------------|   becomes   a |---|  b |----------|
        [==fade==]                   [==]    [=fade=]
```

## Writing The Solution

Make one `Timeline`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(c + e) for a command and the extra space is O(c + e).

Common mistake: Storing the effect that the caller gave. All looks right until the same object is on two clips and one of them is boosted.

**Let every part cut and copy itself, and let the whole put the pieces in place.**

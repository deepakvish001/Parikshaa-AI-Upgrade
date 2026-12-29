## Problem

**Give every reader a sheet that stands still, and hold no version longer than somebody needs it.**

```text
Input              Output
13                 4
save ram=4 dev=0   ram 1:4 3:11
open radio         ram 1:4 3:11 4:15
save ram=10        ram 3:11 4:15
save ram=11        0
read radio ram     dev 1:0
kept ram
open tv
save ram=15
kept ram
close radio
kept ram
read tv dev
kept dev
```

After save 3 the list of `ram` is `1:4 3:11`. Version 1 lives for `radio`, version 3 because it is the newest. Number 2 lies between them and has no reader.

## Understand The Problem

- The scorer never waits for a reader, and a reader never waits for the scorer.
- A version is seen from its save until just before the same player's next one. An open number in that span keeps it alive.
- Saves of other players also raise the number, so a reader's number is often not a number of this player.

> **Note:** The versions a player can have are at most one for each different view that is open, and the newest.

## Coming Up With The Solution

### Example 1: the reader in the middle leaves

`om` has versions 1, 2, 3 and 4, and readers opened after saves 1, 2 and 3. All four stay. The reader of 2 leaves. Version 2 is seen from 2 until just before 3, and nobody is there now, so 1, 3 and 4 stay.

**Why this example?** The oldest reader is still open. A rule that asks only for the oldest would keep version 2 for no one.

### Brute force

Keep the whole history and look up, for each question, what every open reader sees. The answers are right, but nothing is ever freed: the sheet grows with every ball.

### Optimal

Keep each player's versions in order and the open numbers in a sorted list, with repeats. To clean a player, look for each version but the last whether an open number lies in its span; a binary search tells it. Do this for the saved players after a save, and for all players after a close.

## Writing The Solution

Make one `ScoreSheet`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(versions kept * log readers) per close and the extra space is O(versions that somebody sees).

Common mistake: Cleaning everything below the oldest reader and nothing above. One commentator who forgets to close then holds back every version of the match.

**A version lives for its readers: when the last one leaves, it must leave too.**

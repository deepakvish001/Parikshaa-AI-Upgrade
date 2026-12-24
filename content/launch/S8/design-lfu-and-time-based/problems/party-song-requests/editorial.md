## Problem

**Play the most requested song, and among equals the one asked for latest.**

```text
Input   Output
6       1
R 5     1
R 7     2
R 5     5
P       7
P       5
P
```

Song 5 leads with 2 requests. After it plays once, 5 and 7 are equal, and the request of 7 is newer than what is left of 5.

## Understand The Problem

- Every request stays until it is played.
- A play removes one request, the latest of the chosen song.
- With nothing waiting the answer is -1.

> **Note:** The piles hold one entry per waiting request, so memory is the number of requests, not the number of songs.

## Coming Up With The Solution

### Example 1: two songs and one late request

Request 2, then 3, then 3, then 2. Pile 1 has 2, 3 and pile 2 has 3, 2. Play takes 2 from pile 2, then 3 from pile 2. Then pile 1 gives 3 and last 2.

**Why this example?** The last two plays follow the order of the first requests, which the piles remember without any search.

### Brute force

Keep the waiting requests in order, count each song on every play and scan from the newest. With 20000 plays after 20000 requests this is hundreds of millions of steps.

### Optimal

When a song gets its c-th waiting request, push it on pile c. The highest non-empty pile holds exactly the songs with the most requests, newest on top. Popping it lowers that song's count, and its older entry already sits in the pile below. When the top pile empties, the one just below is not empty.

## Writing The Solution

Make one `SongQueue`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

[[visual:party-song-requests-run]]

The time complexity is O(q) and the extra space is O(q).

Common mistake: ordering ties by the song's first request, or removing all requests of a song when it plays.

**One stack for each count keeps both frequency and recency without sorting.**

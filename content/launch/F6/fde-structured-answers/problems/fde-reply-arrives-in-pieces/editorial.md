## Problem

**Put a stream of bytes back into whole lines, show each new text at once, and say which parts never ended.**

```text
Input
1
{"lines": [{"part": "outward", "text": "Delhi to "}, null, {"part": "outward", "text": "Goa"}, {"part": "outward", "end": true}], "lost": 0, "cuts": [15, 45, 50, 85]}

Output
{"end": {"parts": {"outward": "Delhi to Goa"}, "unfinished": []}, "shown": [{}, {"outward": "Delhi to "}, {}, {"outward": "Goa"}, {}]}
```

Nothing is shown until the newline of the first line arrives with the second piece. The part got its `end` line, so nothing is unfinished.

## Understand The Problem

- A piece is a thing of the network, a line is a thing of the model.
- `feed` returns only what is new, `close` returns everything.
- Half a line at the end is not an answer.

> **Note:** An unfinished part tells the desk that the connection broke. Show the text in grey and ask again; do not book from it.

## Coming Up With The Solution

### Example 1: two short lines in three pieces

The lines are `A` and `₹`, each with a newline, together 6 bytes. The pieces have 3, 1 and 2 bytes. After the first piece `A` is whole and one byte of `₹` waits. After the second, two bytes wait. The third brings the last byte and the newline, and now `₹` can be read.

**Why this example?** The three bytes of one letter come in three different pieces.

### Brute force

Keep all bytes, read the whole stream again after each piece, and compare with the last time. It is simple and right, but with many small pieces the start of the answer is read a hundred times.

### Optimal

Keep one rest: the bytes after the last newline. Join it with the piece and split at the newline byte. All bits but the last are whole lines, so they can be decoded and read. The last bit is the new rest.

## Writing The Solution

Make one `LiveAnswer`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) per case and the extra space is O(n).

Common mistake: Calling `decode` on each piece. It works in every test in English and breaks on the first `₹`.

**Split the bytes at newlines first, and make text of them afterwards.**

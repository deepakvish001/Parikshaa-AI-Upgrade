## Problem

**Keep notes in one place that answers the board's questions and that nobody can change from outside.**

```text
Input                  Output
8                      n1 n3
save n1 asha water 2   n2 n3
save n2 ravi mess 5    n2 n3
save n3 asha mess 5    asha water 2
by asha                none
about mess
top 3
get n1
get n9
```

The finders give ids in the order of coming in. n2 and n3 both have 5 stars, so the older one stands first.

## Understand The Problem

- `writtenBy` and `aboutTopic` are questions a warden would ask. The caller never sees a map or a loop.
- `save` is the only door for a change; a changed note that was not saved is just the caller's note.
- A replaced note keeps its place, so an edit does not shuffle the board.

> **Note:** This is the repository pattern: storage behind a small set of methods in the words of the domain.

## Coming Up With The Solution

### Example 1: a note that is read, scribbled on and thrown away

Zoya's note z1 has 1 star. The program gets it and writes 7 on it, but does not save. Asked again, the repository says 1. Now the program gets it, writes 7 and saves; from then on the answer is 7.

**Why this example?** It shows the two copies, one inside and one outside, and the moment they meet.

### Brute force

Give out the inner list and let every caller filter it. Soon the same loop stands in ten places, and any of them can change a note or empty the list.

### Optimal

Keep a map from id to note that remembers the order. Copy a note on the way in and on the way out. One private helper filters and copies, so each finder is one line that says only its own condition, and no finder can forget the copy.

```text
  The program  ---------->  NoteRepository
   |                        save, byId, remove
   |                        writtenBy, aboutTopic
   |                        starredAtLeast
   |                             |
   | its own copies              | owns, in order of adding
   v                             v  0..*
  Note                          Note
  id, author, topic, stars
```

## Writing The Solution

Make one `NoteRepository`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) for a finder, O(n log n) for the sorted one and the extra space is O(n).

Common mistake: Copying only in `save`, and handing out the inner notes. Everything looks right until a caller changes what it got, and the repository changes with it.

**What a repository keeps, only `save` may change.**

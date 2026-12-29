## Problem

**Let pieces share painted looks while each one moves and changes alone.**

```text
Input                   Output
9                       yes
place g1 guard red 1    yes
place g2 guard red 2    yes
same g1 g2              blocked
move g1 2               yes
place r1 rider blue 3   took r1
move g2 3               red-guard@3
show g2                 -
show r1                 red-guard blue-rider
painted
```

g1 and g2 hold one look, so it was painted once. Their squares are their own: g2 can move to 3 while g1 stays on 1.

## Understand The Problem

- Kind and colour are the same for all red guards. The square is not, so it never goes into the look.
- A shared object must stay as it is. Somebody else is looking at it.
- Whether two pieces are on one side is a question about colour, not about the object.

> **Note:** This is flyweight with a rule beside it: what is shared is read only.

## Coming Up With The Solution

### Example 1: a small match on nine squares

Place three blue riders on 7, 8 and 9 and promote the one on 8 to king. The book had blue rider and paints blue king. The piece on 8 now points to the king, the other two still point to the rider. Two paintings, three pieces.

**Why this example?** It shows that a change to one piece is a change of a reference.

### Brute force

Paint one look for each piece. Then writing into a look hurts nobody, but the artist paints the same picture for every guard.

### Optimal

`LookBook` alone talks to the artist and keeps one look for each pair. `Piece` holds a square and a reference. `promote` asks the book for a look of the new kind and the old colour and swaps the reference. All checks come before the book is asked, so a refused call costs nothing.

```text
 Board -----------------------> LookBook ------> «interface» Artist
 place, move, promote,          look(kind,       paint(kind, colour)
 at, lookOf                          colour)
   | 0..* by id                   | one for each pair
   v                              v
 Piece ------------------------> Look
 square (its own)                kind, colour (never change)
                                 draw(square)
```

## Writing The Solution

Make one `Board`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a call and the extra space is O(n) small pieces and O(k) looks for k pairs.

Common mistake: Writing the new kind into the shared look. With one guard on the board it looks right; with two, both become kings, and the book then gives a king to everyone who asks for a guard.

**Never edit what is shared: point to something else.**

**For each question, find how many rooms get a number and how many stickers are left.**

Room numbers are made of stickers, **one sticker for each digit**: room `7` needs 1 sticker and room `245` needs 3.

- `first`: the room number where labelling starts. Rooms are labelled in order: `first`, `first + 1`, `first + 2`, and so on.
- `s`: the stickers available.

Labelling stops at the first room for which the remaining stickers are not enough. A room is never half labelled.

Write the function `labelRooms(first, s)` (in Python and C: `label_rooms`) that returns these two numbers.

The captain types the batting order as one note: names with commas between them. The typing is careless. There are extra spaces around names and between the words of a name, and some commas have nothing between them.

**Write the function `battingOrder(note)`.** It returns one clean line:

- the names in the same order, joined by ` > `;
- inside a name, words are separated by exactly one space, with no space at either end;
- an empty piece (nothing, or only spaces) is not a player;
- after the names comes ` | last: ` and the name of the last player again.

If the note has no player at all, return `NONE`. The program around your function calls it once for every note.

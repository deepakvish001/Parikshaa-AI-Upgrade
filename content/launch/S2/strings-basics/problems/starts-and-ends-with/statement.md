In the Hindi period at Gyan Jyoti School, Iyer ma'am plays a game called **Aage-Peeche**. She writes a word `w` on the board and holds up a card with a piece of letters `p`. The class must say where the piece sits:

- `BOTH` if `w` **starts with** `p` and also **ends with** `p`;
- `START` if `w` starts with `p` but does not end with it;
- `END` if `w` ends with `p` but does not start with it;
- `NONE` if neither is true.

"Starts with `p`" means the first `|p|` characters of `w` are exactly `p`. "Ends with `p`" means the last `|p|` characters of `w` are exactly `p`.

You get `t` rounds. **For each pair `w p`, print `BOTH`, `START`, `END` or `NONE`.**

Write two functions:

- `startsWith(w, p)` returns true if `w` starts with `p`;
- `endsWith(w, p)` returns true if `w` ends with `p`.

The program around them reads the pairs and prints the word for each one.

The piece can be **longer than the word**. Then it cannot fit at either end, and the answer is `NONE`. If `p` is the whole word `w`, the answer is `BOTH`.

A big wedding orders not one card but a **suite**: monogram, invitation, envelope, menu, name tags, thank-you card. Each part is drawn from some of the family's words and from other parts: the invitation carries the monogram, the envelope carries the invitation's border. One drawing takes the drawing machine two to five minutes.

**What the customer saw.** "Mrs Iyer changes a phone number at nine in the evening, and the machine draws the whole suite again: forty minutes. At half past nine she wants the old number back, and it is forty minutes more. In one evening I can serve two families." The pictures that come out are right.

**The class `Suite(parts, draw)` should** give the pieces of a suite again and again, while words and ink change.

- `parts` is a dict from a part's name to a dict with `kind`; `of`, a list of what it is made from, in order: names of words or of other parts; and `ink`, `True` if it is printed in the family's ink. Parts stand in any order, and never go round in a circle.
- `draw(kind, inputs, ink)` makes one drawing and returns the piece, a text. `inputs` is the list of the words and pieces named in `of`, in that order. `ink` is the family's ink, or `None` for a part whose `ink` is `False`. The piece depends on **these three and on nothing else**.
- `pieces(words, ink)` is called once at the start and once after each change, always with **all** words and the ink of now. Return a dict from the name of every part to its piece.
- **Limit:** in the whole life of the object **never have the same drawing made twice**: the same kind, the same inputs in the same order, the same ink. That holds for a change that is taken back, for two parts that are the same drawing, and for a part that is needed by several others. It also means: if a part was drawn anew but looks as before, what is made from it is not drawn again.

The program runs. **Repair `Suite` so that it keeps the limit.** The program around it plays the drawing machine and counts the drawings that it has made before.

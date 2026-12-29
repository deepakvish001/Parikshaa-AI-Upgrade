Repair the class `Suite`, which makes all pieces of a wedding card suite, so that it **never has the same drawing made twice**.

**What the customer saw.** "Mrs Iyer changes a phone number, and the machine draws the whole suite again: forty minutes. Then she wants the old number back, and it is forty minutes more." The pictures are right. A suite has parts such as monogram, invitation and envelope. Each part is drawn from some of the family's words and from other parts.

**The class `Suite(parts, draw)`**

- `parts` is a dict from a part's name to a dict with `kind`; `of`, the ordered list of what it is made from: names of words or of other parts; and `ink`, `True` if it is printed in the family's ink. Parts stand in any order, and never go round in a circle.
- `draw(kind, inputs, ink)` makes one drawing and returns the piece, a text. `inputs` is the list of the words and pieces named in `of`, in that order. `ink` is the family's ink, or `None` for a part whose `ink` is `False`. The piece depends on **these three and on nothing else**.
- `pieces(words, ink)` is called once at the start and once after each change, always with **all** words and the ink of now. **Return** a dict from the name of every part to its piece.

**Limit:** the same drawing means the same kind, the same inputs in the same order and the same ink. In the whole life of the object it is made once. That holds

1. for a change that is taken back;
2. for two parts that are the same drawing;
3. for a part that several others need;
4. for what is made from a part that was drawn anew but looks as before.

The program around it plays the drawing machine and counts the repeated drawings.

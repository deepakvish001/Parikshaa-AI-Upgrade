The first search is quick and rough. The vendor also sells a **scorer** that really reads a text against the question. It is good and slow, and a caller is on the line, so there is a limit of calls. In the trial the operators noticed: long circulars never came up, because the answer stood on their second page. And when the scorer was busy, good circulars were gone from the screen.

`hits` is the first search's result, best first: dicts with `id` and `text`. `scorer` is given to you:

- `scorer.rate(texts)` takes a list of 1 to `scorer.size` texts and returns a list of their scores, whole numbers from 0 (another matter) up. It reads only the **first `scorer.limit` words** of each text and says nothing about the rest. Sometimes it is busy and returns `None`: nothing was read, but the call is spent;
- `scorer.left()` is the number of calls that you still have. A call with none left, or with too many texts, ends the program.

**Write `second_look(scorer, hits, k)`:**

1. Cut the words of every text into **pieces** of `scorer.limit` words; the last piece may be shorter. Join the words of a piece with one space.
2. Put all pieces in one line: the first hit's pieces in order, then the second hit's, and so on. Send them in this order, always `scorer.size` in a call; only the last call may have fewer. After a `None` send the same pieces again. Stop when all pieces are rated or no call is left.
3. A hit is **judged** when all of its pieces are rated. Its score is its **best** piece.

Return the first `k` IDs of this order: first the judged hits with a score above 0, highest score first, equal ones in the first search's order; then the hits that were **not** judged, in the first search's order. A judged hit with score 0 is about something else and is left out.

The program around your function plays the scorer and prints your list and the number of calls.

Put search hits in a better order with a slow scorer that you may call only a few times.

A helpline's first search is quick and rough. A **scorer** really reads a text against the question, but a caller is waiting. In the trial, long circulars with the answer on the second page never came up, and when the scorer was busy, good ones were gone.

`hits` is the first search's result, best first: dicts with `id` and `text`. `scorer` is given to you:

- `scorer.rate(texts)` takes 1 to `scorer.size` texts and returns the list of their scores, whole numbers from 0 (another matter) up. It reads only the **first `scorer.limit` words** of each text. When busy it returns `None`: nothing was read, but the call is spent.
- `scorer.left()` is the number of calls you still have. A call with none left, or with too many texts, ends the program.

**Write `second_look(scorer, hits, k)`:**

1. Cut the words of every text into **pieces** of `scorer.limit` words; the last piece may be shorter. Join the words of a piece with one space.
2. Send all pieces in order, the first hit's, then the second hit's, and so on, always `scorer.size` in a call; only the last call may have fewer. One call may hold pieces of several hits. After a `None` send the same pieces again. Stop when all pieces are rated or no call is left.
3. A hit is **judged** when all of its pieces are rated. Its score is its **best** piece.

**Return the first `k` IDs of this order:**

- first the judged hits with a score above 0, highest score first, equal ones in the first search's order;
- then the hits that were **not** judged, in the first search's order.

A judged hit with score 0 is left out.

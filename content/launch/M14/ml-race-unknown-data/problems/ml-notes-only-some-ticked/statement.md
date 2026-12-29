**Say for each unticked note whether it is about a lost thing**, learning only from some ticked lost-thing notes and unticked ones.

**Write `find_wanted(ticked, others)`.** Both are lists of notes, a note a list of words. Return one number per note of `others`, in order: 1 if about a lost thing, 0 if not.

About the data:

- A volunteer ticked lost-thing notes at random, then left. So every ticked note is about a lost thing, but an unticked one may be either.
- No note is surely *not* about a lost thing.
- Nobody knows how many unticked notes are wanted: maybe one in five or one in two, varying by case.
- Words are replaced by made-up words, fresh for each case; a word always maps to the same one within a case.
- Many words are used by everyone; people lose different things and write for many other reasons.

Over all cases of a file, with $TP$ wanted marked 1, $FP$ unwanted marked 1, $FN$ wanted marked 0:

$$F_1 = \frac{2 \cdot TP}{2 \cdot TP + FP + FN}$$

Accepted when $F_1$ is **at least 0.83**. Sample answers are from our solution; yours may differ. A case's first two numbers are a ticket receipt with no clue.

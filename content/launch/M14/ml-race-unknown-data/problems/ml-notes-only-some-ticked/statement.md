During a temple festival the help desk gets hundreds of short notes. Some are about **lost things**; the others are about everything else. A volunteer began to put a tick on the notes about lost things, picking them at random, and then went home. So every ticked note is about a lost thing, but a note **without** a tick may be of either kind.

**Say for every note without a tick whether it is about a lost thing.** You may use any method; only the score counts.

What the desk says about the data:

- Nobody ever wrote down a note that is surely *not* about a lost thing. There is no such example.
- Nobody knows how many of the notes without a tick are wanted. It may be one in five or one in two, and it differs from case to case.
- To keep people's names private, every word was replaced by a made-up word, in a new way for each case. One word always became the same made-up word inside a case.
- Many words are used by everybody. People lose different things, and they write notes for different other reasons.

**Write `find_wanted(ticked, others)`.** Both are lists of notes, and a note is a list of words. Return one number for each note of `others`, in order: 1 when it is about a lost thing, 0 when it is not.

The judge takes all cases of a test file together. Let $TP$ be the wanted notes you marked 1, $FP$ the unwanted ones you marked 1, and $FN$ the wanted ones you marked 0:

$$F_1 = \frac{2 \cdot TP}{2 \cdot TP + FP + FN}$$

A file is accepted when $F_1$ is **at least 0.84**. The answers shown in the samples are those of our own solution; yours may differ.

The first line of a case is a ticket. Its first two numbers are only a receipt for the judge and carry no clue.

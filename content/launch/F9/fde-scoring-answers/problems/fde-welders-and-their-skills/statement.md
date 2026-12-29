Measure how often an AI reader adds a skill that a resume does not have, and how often it misses one.

A recruitment desk sends welders and fitters to factories. An added skill sends a man who cannot do the job; for a missed one the right man is never called.

**Write `skill_report(aliases, resumes)`.** Every resume is a dict with `key` (the skills that a person found, a list of texts) and `read` (the reader's list).

Clean every skill on both sides: take away the spaces at its ends, make it small, and if the result is in `aliases`, take what `aliases` gives for it. Look it up once only. Within one resume a skill counts **once**, in however many spellings it is there.

**Over all resumes together**, count the skills in both lists of a resume (`found`), only in `read` (`extra`) and only in `key` (`missed`).

**Return a dict** with these three counts and:

- `precision`: how many percent `found` is of `found + extra`.
- `recall`: how many percent `found` is of `found + missed`.
- `most_extra` and `most_missed`: the skill that was extra, or missed, in the most resumes. On a tie take the first in Python's order of texts. `None` when there is none.

Percents are whole numbers, and a half goes up: `62.5` becomes `63`. A percent with `0` below the line is `None`, not `0`.

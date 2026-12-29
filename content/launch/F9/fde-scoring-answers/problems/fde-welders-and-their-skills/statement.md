A recruitment desk supplies welders and fitters to factories. The reader pulls the skills out of every resume. Murugan, who sends the people out, has two fears: "If it adds a skill that is not there, I send a man who cannot do the job. If it misses one, I never call the right man. How often does each happen? And which skill is it?"

**Write `skill_report(aliases, resumes)`.** Every resume is a dict with `key` (the skills that Murugan found, a list of texts) and `read` (the reader's list).

First bring every skill, on both sides, to its one name: take away the spaces at its ends, make its letters small, and if the result is in `aliases`, take what `aliases` gives for it. Look it up once only. Within one resume a skill counts **once**, however often and in however many spellings it is there.

Now, over **all resumes together**, count the skills that are in both lists of a resume (`found`), only in `read` (`extra`) and only in `key` (`missed`).

Return a dict with these three counts and:

- `precision`: how many percent of the read skills are really there, `found` out of `found + extra`.
- `recall`: how many percent of the skills that are there were read, `found` out of `found + missed`.
- `most_extra` and `most_missed`: the skill that was extra, or missed, in the most resumes. If several are equal, take the first in the order of Python's text comparison. `None` when there is none.

Percents are whole numbers, and a half goes up: `62.5` becomes `63`. When the number below the line is `0`, the percent is `None`, not `0`.

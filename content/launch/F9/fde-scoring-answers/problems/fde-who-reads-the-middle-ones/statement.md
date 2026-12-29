Choose two score lines so that an AI's mistakes and the reading by people cost the least together.

A recruitment desk shortlists high scores at once, turns low ones down at once, and people read only the middle. Last month people read everything, so you know who was really good.

**Write `choose_lines(resumes, costs, room)`.**

- `resumes`: dicts with `role`, `score` (0 to 100) and `good` (`True` or `False`).
- `costs`: for each role a dict of three costs in paise: `missed`, `wasted` and `read`.
- `room`: the most resumes that people can read.

Two whole numbers `low` and `high` with `0 ≤ low ≤ high ≤ 101` decide about a resume:

- `score ≥ high`: shortlisted. If the person is not good, it costs `wasted` of the role.
- `score < low`: turned down. If the person is good, it costs `missed` of the role.
- all others: a person reads it and decides rightly. It always costs `read` of the role.

Find the two lines with the **smallest total cost** among those where at most `room` resumes are read. On a tie take the fewest resumes read, then the smallest `low`, then the smallest `high`.

**Return a dict** with `low`, `high`, `cost`, `read` (how many are read), `missed` (how many good ones are turned down) and `wasted` (how many not good ones are shortlisted).

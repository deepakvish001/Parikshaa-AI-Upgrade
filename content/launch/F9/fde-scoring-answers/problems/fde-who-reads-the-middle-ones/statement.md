A recruitment desk fills jobs in warehouses. The AI gives each resume a score from 0 to 100: how well does the person fit? Now Kavita, who owns the desk, wants to draw two lines. Above the upper one a person is shortlisted at once, below the lower one turned down at once, and somebody reads only the resumes in the middle. "A good forklift driver whom we turn down costs me much more than a packer whom we call for nothing. And my two readers cannot read everything."

Last month everything was read by people, so you know who was really good.

**Write `choose_lines(resumes, costs, room)`.** Every resume is a dict with `role`, `score` (0 to 100) and `good` (`True` or `False`). `costs` gives for each role a dict of three costs in paise: `missed`, `wasted` and `read`. `room` is the largest number of resumes that people can read.

Two whole numbers `low` and `high` with `0 ≤ low ≤ high ≤ 101` decide about a resume:

- `score ≥ high`: shortlisted. If the person is not good, it costs `wasted` of the role.
- `score < low`: turned down. If the person is good, it costs `missed` of the role.
- all others: a person reads it and decides rightly. It always costs `read` of the role.

Find the two lines with the **smallest total cost** among those where at most `room` resumes are read. If several have the same cost, take the one where the fewest resumes are read; then the smallest `low`; then the smallest `high`.

Return a dict with `low`, `high`, `cost`, `read` (how many are read), `missed` (how many good ones are turned down) and `wasted` (how many not good ones are shortlisted).

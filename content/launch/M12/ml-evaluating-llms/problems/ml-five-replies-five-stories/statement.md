A cab app's chat helper sometimes makes things up. The team asks it each question `r` times. If all replies tell one story, it probably knows; if every reply tells another story, it is guessing.

For question `i` you get:

- `logp[i, a]`: the natural log of the chance the helper gave to its reply `a`;
- `entail[i, a, b]`: how surely reply `a` implies reply `b`, from 0 to 1 (not the same as `b` implies `a`);
- `right[i]`: 1 if the answer the app would show is right, else 0.

**1. Groups.** Replies `a` and `b` **mean the same** when `entail` is at least `line` in **both** directions. Take the replies in order `0, 1, ...`. A reply joins the earliest group whose **first** reply means the same as it; if there is none, it starts a new group.

**2. Doubt.** Scale the chances of the `r` replies of a question so that they add up to 1. The weight $m_c$ of a group is the sum over its replies. The doubt of the question is

$$D = -\sum_{c} m_c \log m_c$$

with the natural log, and $0 \log 0 = 0$. For steps 3 and 4 round $D$ to 8 decimals, so that equal doubts are really equal.

**3. Does doubt find wrong answers?** Take a random wrong answer and a random right one. `find` is the chance that the wrong one has the larger doubt; equal doubts count as one half. If there is no wrong or no right answer, `find` is `-1`.

**4. Holding back.** The app picks a limit, shows every answer with a doubt at or below it and holds back the rest. At least `goal` percent of the shown answers must be right. `shown` is the largest number of answers it can show, or 0 if no limit works.

**Write `hold_back(logp, entail, line, right, goal)`.** Return the array of doubts, not rounded, then `find`, then `shown`. Do not change the inputs.

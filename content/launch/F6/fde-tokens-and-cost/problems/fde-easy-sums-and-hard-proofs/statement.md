The tuition company has two models. The cheap one solves most sums in class 6 arithmetic and almost no geometry proof. The strong one costs many times as much. "Use the cheap one where it works," says the founder, "but nobody can tell me beforehand where that is." So your code finds out while it runs, topic by topic.

**Write `solve_all(questions, cheap, strong, check, cheap_cost, strong_cost, trial)`.** Each question is a dict with `id` and `topic`. Handle them in order. Three functions are given to you:

- `cheap(question)` and `strong(question)` make one call and return the answer as text, or `None` when the model gave none. A call costs `cheap_cost` or `strong_cost` paise, answered or not.
- `check(question, answer)` puts the answer back into the sum and returns `True` or `False`. It costs nothing, and it is `False` for `None`.

For each question first decide **which model to begin with**, from the topic's record: how many of its questions the cheap model has tried so far, and how many of these answers passed the check.

- With fewer than `trial` tries in this topic, begin with the cheap model: you do not know enough yet.
- After that, take the topic's share of passed answers as the chance that the cheap model succeeds now. Begin with it only if that is **expected to cost less** than going straight to the strong model. When both are expected to cost the same, go straight to the strong one.

If the cheap model's answer fails the check, ask the strong model too. The strong model's answer is checked as well, and when it fails, a teacher takes the question.

Return a list with one dict for each question, in order: `id`, `by` (`"cheap"`, `"strong"` or `"teacher"`) and `answer`, which is `None` for a teacher.

Answer each question with a cheap or a strong model, and learn topic by topic which one to begin with.

A tuition company's cheap model solves most sums in class 6 arithmetic and almost no geometry proof. The strong one costs many times as much, and nobody knows beforehand where the cheap one works.

**Write `solve_all(questions, cheap, strong, check, cheap_cost, strong_cost, trial)`.** Each question is a dict with `id` and `topic`. Handle them in order. Three functions are given:

- `cheap(question)` and `strong(question)` make one call and return the answer as text, or `None`. A call costs `cheap_cost` or `strong_cost` paise, answered or not.
- `check(question, answer)` returns `True` or `False`. It costs nothing, and it is `False` for `None`.

For each question:

1. Look at the topic's record: how many of its questions the cheap model has tried so far, and how many of these answers passed the check.
2. With fewer than `trial` tries, begin with the cheap model.
3. After that, take the share of passed answers as the chance that the cheap model succeeds now. Begin with it only if that is **expected to cost less** than going straight to the strong model. At equal cost go straight to the strong one.
4. If the cheap model's answer fails the check, ask the strong model too. Its answer is checked as well. If that fails, a teacher takes the question.

**Return a list with one dict for each question**, in order: `id`, `by` (`"cheap"`, `"strong"` or `"teacher"`) and `answer`, which is `None` for a teacher.

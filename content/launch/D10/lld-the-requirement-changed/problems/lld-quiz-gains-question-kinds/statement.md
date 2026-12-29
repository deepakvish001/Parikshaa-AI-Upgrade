**Extend the working `Quiz` so that it takes any kind of question, negative marks and a corrected answer key.** The code in your editor already runs a quiz with the kinds `OneChoice` and `NumberAnswer`, whose marking sits inside `Quiz`.

What works today and must stay:

- `addQuestion(id, question, penalty)`: `false` when the `id` is taken.
- `answer(student, id, text)`: `false` when there is no such question. A second answer of the same student to the same question replaces the first.
- `score(student)` is the sum of the student's points, `0` for an unknown student.
- `ranking()` returns every student who ever gave an accepted answer: highest score first, equal scores in alphabetical order.

What is new:

- The interface `Question` is given. `pointsFor(text)` returns the points this answer earns, from `0` up.
- `OneChoice(marks, right)` gives `marks` when the text is exactly `right`, otherwise `0`.
- `NumberAnswer(marks, low, high)` gives `marks` when the text has only digits and its number is from `low` to `high`, both included, otherwise `0`.
- `ManyChoice(marks, right)` is a new kind. `right` holds the letters of all right options, such as `acd`. The text holds the chosen letters in any order; a letter written twice counts once. One wrong letter gives `0`. Otherwise it gives `marks` × right letters chosen / letters in `right`, rounded down.
- An answer that earns `0` points takes `penalty` off the score. No answer takes nothing off. A score can go below `0`.
- `clear(student, id)` takes an answer back: `false` when there is none.
- `replaceQuestion(id, question)` corrects the answer key: `false` when the `id` is unknown. The penalty stays, and all answers already given count by the new question.

The program has a kind of its own, `LengthAnswer`.

In Python the methods are `add_question`, `replace_question` and `points_for`.

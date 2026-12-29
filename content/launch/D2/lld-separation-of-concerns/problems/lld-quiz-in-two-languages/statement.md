**Take the words of the screen out of the class `Quiz`**, so that the same quiz can speak English and Hinglish.

The old quiz is in your part of the starter. It returns English sentences, and it even reads its own last sentence to decide on the extra points.

Given are the interface `Presenter`, with `show(result)` that returns one line, and the class `Result(kind, gained, score, lives, over)`.

`Quiz(key, lives)`: `key` holds the right letter of each question, like `abca`. `answer(letter)` answers the next question and returns a `Result`:

- A right answer has the kind `right`. It gains `10` points, or `15` when the answer just before it in this quiz was right too.
- A wrong answer has the kind `wrong`, gains `0` and takes one life.
- After both, the next question comes. The quiz is over when no question or no life is left.
- When the quiz is already over, the kind is `closed`, `gained` is `0`, and nothing changes.
- `score`, `lives` and `over` tell how things stand after this answer. A result that was given out never changes later.

`EnglishPresenter()` and `HinglishPresenter()` turn a result into words:

| kind | English | Hinglish |
|---|---|---|
| `right` | `right, 10 points, score 25` | `sahi, 10 ank, score 25` |
| `wrong` | `wrong, 2 lives left` | `galat, 2 jaan baaki` |
| `closed` | `the quiz is over, score 25` | `quiz khatam hai, score 25` |

For one life, English says `1 life left`. When a `right` or `wrong` answer ends the quiz, ` - the end, score 25` or ` - samaapt, score 25` follows on the same line.

The program runs many quizzes, changes the presenter in the middle, shows old results again, and has a presenter of its own.

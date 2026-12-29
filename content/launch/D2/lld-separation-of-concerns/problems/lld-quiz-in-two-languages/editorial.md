## Problem

**Let the quiz decide and let the presenters talk.**

```text
Input         Output
6             right, 10 points, score 10
quiz abca 2   right, 15 points, score 25
try 1 a       wrong, 1 life left
try 1 b       right, 10 points, score 35 - the end, score 35
try 1 d       the quiz is over, score 35
try 1 a
try 1 a
```

The points are 10, then 15 for two right answers in a row, then 0, then 10 again. A fifth answer finds the quiz over.

## Understand The Problem

- `kind`, `gained`, `score`, `lives` and `over` are facts, the same in every language.
- The difference between `1 life` and `2 lives` is English grammar, so it lives in `EnglishPresenter`.
- `again` shows that a result is a picture of one moment.

> **Note:** The old quiz asked its last sentence a question that one boolean can answer.

## Coming Up With The Solution

### Example 1: a quiz with the key cc and one life

The answer `c` gives the facts right, 10, score 10. English says `right, 10 points, score 10`. The answer `a` takes the only life, so the facts are wrong, 0, score 10, over. Hinglish says `galat, 0 jaan baaki - samaapt, score 10`.

**Why this example?** The language changes in the middle, and the score is still 10.

### Brute force

Copy the quiz and translate its sentences. In the copy the check for `right` finds `sahi`, and nobody gets 15 any more. Each new rule must be written twice.

### Optimal

`Quiz` keeps numbers and one boolean, and makes a new `Result` for every answer. A presenter reads the result and builds a line. It has no fields, so it can be changed at any time and used for many quizzes. A third language is one more class.

```text
   Quiz ------- makes -------> Result
   answer(letter)               kind, gained, score, lives, over
                                  ^
                                  | reads
                             «interface»
                              Presenter
                              show(result)
                              ^    ^    ^
                              |    |    |
               EnglishPresenter    |    CodePresenter
                    HinglishPresenter    (the program's)
```

## Writing The Solution

Make one `Quiz`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for an answer and the extra space is O(k).

Common mistake: Letting the presenter remember the score because it has seen all the points. After a change of language it has missed some of them.

**Return facts, and choose the words at the very edge.**

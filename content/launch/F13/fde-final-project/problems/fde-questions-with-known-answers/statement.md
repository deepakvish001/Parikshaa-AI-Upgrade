Measure how often the helper of step 4 is right, on questions whose answers are known. **Write `score(golden, before, ask)`.**

This is step 6 of 7. Meenal has written down real questions of the clerks and what a right answer must contain. For some the helper must keep quiet, because the rules have no answer. A model does not say the same thing each time, so one lucky answer proves nothing. Steps 1 to 4 are ready in the starter; step 5 is not needed here.

`ask(question)` runs the helper once and returns `{"status", "text", "sources"}`; the status is `"ok"`, `"ask a person"` or `"no source"`.

An item of `golden` is:

- `id`, `kind` (such as `"rule"` or `"stand"`) and `question`;
- `want`: a list of groups of phrases, such as `[["500"], ["fine", "penalty"]]`. From **every** group at least **one** phrase must be in the text. It is `None` when the question must not be answered;
- `source`: the `id`s of the passages that are right. At least one of them must be among the sources of the answer.

A phrase is in the text when it stands there as whole words, in small or big letters: neither a letter nor a digit is right before or right after it. So `50` is not in `500 rupees`, but `fine` is in `The Fine: 500`.

**One answer** has the first of these faults that fits, or none:

1. `want` is `None`: `"answered"` when the status is `"ok"`. Every other status is right.
2. Otherwise `"silent"` when the status is not `"ok"`; `"words"` when a group is not met; `"source"` when none of the right passages is named.

Go through `golden` in order and ask each question exactly **3 times in a row**. The question has passed only when all three answers are without a fault.

**Return a dict**

- `kinds`: from each kind to `[passed, all]`, the numbers of questions;
- `percent`: the share of all questions that passed, in whole percent, **rounded down**;
- `failed`: from the `id` of each question that did not pass to the fault of its first wrong answer;
- `shaky`: the `id`s with one or two wrong answers of the three;
- `worse`: the `id`s that failed now although `before[id]` is `True`. `before` is last week's result; it can lack new questions and can have old ones that are gone.

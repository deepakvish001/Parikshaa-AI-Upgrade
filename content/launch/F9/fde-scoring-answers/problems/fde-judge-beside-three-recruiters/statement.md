Decide whether a judge model may mark notes in place of people, by how often the people agree with **each other**.

At a recruitment desk, recruiters mark some of the AI's notes about candidates. A second model, the judge, marks them too. May it read the rest alone?

**Write `judge_report(notes, margin, least)`.** Every note is a dict with `people`, a dict from a recruiter's name to `"pass"` or `"fail"`, and `judge`, which is `"pass"`, `"fail"` or `None`. Not everybody reads every note.

**Use only the notes with a mark of the judge and marks of at least 2 people.** Work out over all of them together:

- `used`: how many notes they are.
- `people`: of all pairs of two people on the same note, the percent with equal marks.
- `judge`: of all pairs of the judge and one person on the same note, the percent with equal marks.
- `one_word`: the percent of the people's marks that are the more frequent word. A judge who always says that word gets this.
- `lenient`: how many notes the judge passes while **more than half** of the people say `"fail"`. `harsh`: the other way round.

`verdict` is the first of these that is true:

1. `"too few notes"`: `used` is less than `least`.
2. `"below people"`: `judge` is lower than `people` by more than `margin` percent points.
3. `"no better than one word"`: `judge` is not greater than `one_word`.
4. `"can stand in"`.

**Return a dict with these seven values.** Percents are whole numbers and a half goes up, but **the verdict compares the exact values**. If no note can be used, the three percents are `None`.

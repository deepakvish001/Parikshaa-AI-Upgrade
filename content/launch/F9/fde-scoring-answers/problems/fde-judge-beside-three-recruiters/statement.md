A recruitment desk's AI writes notes about candidates, 400 a day. Three recruiters read some of them and mark each `"pass"` or `"fail"`. A second model, the judge, marks them too. Revathi, who runs the desk, asks: "The judge agrees with my people in 75 of 100 cases. Is that good? May it read the rest alone?" That depends on how often her people agree with **each other**.

**Write `judge_report(notes, margin, least)`.** Every note is a dict with `people`, a dict from a recruiter's name to `"pass"` or `"fail"`, and `judge`, which is `"pass"`, `"fail"` or `None`. Not everybody reads every note.

**Use only the notes that have a mark of the judge and marks of at least 2 people.** From these notes work out, always over all of them together:

- `used`: how many notes they are.
- `people`: take every pair of two people who marked the same note. In how many percent of the pairs are the two marks equal?
- `judge`: take every pair of the judge and one person on the same note. In how many percent are the two marks equal?
- `one_word`: what a judge would reach who says the same word for every note, with the better of the two words: the percent of the people's marks that are the more frequent word.
- `lenient`: the notes where the judge says `"pass"` and **more than half** of the people say `"fail"`. `harsh`: the notes where it is the other way round.

Then `verdict` is the first of these that is true:

1. `"too few notes"`: `used` is less than `least`.
2. `"below people"`: `judge` is lower than `people` by more than `margin` percent points.
3. `"no better than one word"`: `judge` is not greater than `one_word`.
4. `"can stand in"`.

Return a dict with these seven values. The three percents are whole numbers and a half goes up, but **the verdict compares the exact values**. If no note can be used, the three percents are `None`.

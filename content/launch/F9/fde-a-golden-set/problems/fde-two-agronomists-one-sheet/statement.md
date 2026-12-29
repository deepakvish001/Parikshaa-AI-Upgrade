Before the AI helper of a crop advice line is tested, two agronomists write down the right topic of each farmer's question. If even they do not agree, no helper can be marked by their sheet. Meera, who runs the line, wants to know how often they agree and **what they mix up**.

**Write `compare_sheets(first, second)`.** Each sheet is a list of rows `{"q": ..., "label": ...}` in the order they were typed.

- Clean each label: remove spaces at both ends and make it small letters. A label that is `null` or empty after that says nothing: treat the row as if it were not there.
- When a sheet has several rows with a label for the same `q`, the **last** of them counts. She changed her mind.
- Compare only the questions that have a label in **both** sheets.

Return a dict with:

- `both`: how many questions were compared;
- `same`: on how many of them the labels are equal;
- `percent`: `same` out of `both` in whole percent, half rounded up; `null` when `both` is `0`;
- `mixed`: for the questions with different labels, one list `[label, label, times]` for each pair of labels. Who said which does not matter: the two labels stand in alphabetical order. The pair with the most `times` comes first; equal ones in alphabetical order of the first label, then of the second.

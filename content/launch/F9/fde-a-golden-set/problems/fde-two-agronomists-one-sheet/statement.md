Work out how often two people gave the same label to the same question, and which labels they mix up.

Two agronomists of a crop advice line write down the topic of each farmer's question. If they do not agree, no AI helper can be marked by their sheet.

**Write `compare_sheets(first, second)`.** Each sheet is a list of rows `{"q": ..., "label": ...}` in the order they were typed.

1. Clean each label: remove spaces at both ends and make it small letters. Leave out a row whose label is `null` or then empty.
2. When a sheet has several rows left for the same `q`, the **last** of them counts.
3. Compare only the questions that have a label in **both** sheets.

**Return** a dict with:

- `both`: how many questions were compared;
- `same`: on how many of them the labels are equal;
- `percent`: `same` out of `both` in whole percent, half rounded up; `null` when `both` is `0`;
- `mixed`: for the questions with different labels, one list `[label, label, times]` for each pair of labels.

The two labels of a pair stand in alphabetical order; who said which does not matter. The pair with the most `times` comes first; equal ones in alphabetical order of the first label, then of the second.

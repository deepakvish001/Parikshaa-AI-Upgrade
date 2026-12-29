**Count the diary entries whose removal leaves a diary that can be trusted**, when **exactly one** entry must be struck out.

- A recording has `n` animal codes in order. A diary has `m` codes.
- A diary can be trusted only if its entries appear in the recording **in the same order**, with any number of other calls between them.
- Entries are counted by position: equal codes at two positions are two different choices.
- An empty diary can always be trusted.

Write the function `strikeChoices(diary, record)` (in Python and C: `strike_choices`) that returns this count.

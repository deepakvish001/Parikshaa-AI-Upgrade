## Problem

**Compare meanings from the clerks' list instead of letters, and count each meaning once.**

```text
Input
2
{"circulars": [{"id": "PEN-014", "date": "2026-04-01", "text": "Pension forms are at the school."}, {"id": "RAT-005", "date": "2025-06-30", "text": "The final instalment for every below poverty line family."}, {"id": "RAT-009", "date": "2026-04-01", "text": "Below poverty line: who is on the list."}], "groups": [["below poverty line", "bpl", "yellow card"], ["instalment", "kist"]], "skip": ["the", "for"], "question": "kist for the BPL", "k": 5}
{"circulars": [{"id": "PEN-014", "date": "2026-04-01", "text": "Pension forms are at the school."}], "groups": [], "skip": ["the", "for"], "question": "for the", "k": 1}

Output
[["RAT-005", 2], ["RAT-009", 1]]
[]
```

`kist for the BPL` becomes two groups. RAT-005 holds a phrase of each, RAT-009 of one, and PEN-014 of none.

## Understand The Problem

- A group is one thing, whichever of its phrases was typed or printed.
- The longest phrase is read first: a `ration card` is not a `ration` and a `card`.
- In a circular's text every phrase that stands there counts; the longest rule is only for the question.

> **Note:** Keep this list as a file that the clerks can correct themselves. New short forms appear every month, and no model knows the ones of a single office.

## Coming Up With The Solution

### Example 1: the question `new oap kist` with `skip` = `new`

`new` is skipped, `oap` gives the pension group, `kist` the instalment group. A circular of May that says `old age pension` and `oap` gets 1. One of January with `old age pension` and `instalment` gets 2 and wins, although it is older.

**Why this example?** It shows that repeating one meaning must not beat two meanings.

### Brute force

Cut the longest fitting phrase from the front of the question as a string, then search every phrase in every text with blanks around it. Clear and right, but each text is read once for each phrase.

### Optimal

Put all phrases in a dict that leads to the number of the group. Read the question with the longest try first. For each text collect the group numbers of all runs of 1 to 4 words, and count what both sets share.

## Writing The Solution

Read the input, call `search`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(W) per case with W words in all, plus the sorting and the extra space is O(W).

Common mistake: Pasting all the synonyms into the question. Then a circular that lists all the names of a card beats the one that answers.

**Synonyms make one thing easier to find; they must not make it heavier.**

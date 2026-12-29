## Problem

**Answer from the rules and the cards only, and let nothing out whose sources do not hold.**

```text
Input
1
{"export": "Stand;Place;Permit;Valid till;Cycles\n7;Lake Gate;CP-114;31/03/2027;24", "master": [{"id": "M1", "place": "Lake Gate", "permit": "CP-114", "allowed": 30}], "rules": [{"id": "R1", "text": "A permit is renewed 30 days before it ends. The fee is 1200 rupees."}, {"id": "R2", "text": "Lights must burn from 6 to 10 in the evening. The fine is 250 rupees."}], "questions": [{"question": "May stand 7 keep 40 cycles?", "replies": [{"text": "Yes, 40 are allowed.", "sources": ["S-007"]}, {"text": "No, 30 are allowed there.", "sources": ["S-007"]}]}, {"question": "Who won the match yesterday?", "replies": [{"text": "The home team.", "sources": ["R1"]}]}]}

Output
[{"calls": [[["S-007"], null], [["S-007"], "number"]], "sources": ["S-007"], "status": "ok", "text": "No, 30 are allowed there."}, {"calls": [], "sources": [], "status": "no source", "text": null}]
```

In sample 1 the first reply to the first question says 40. Its source is the card, and the card says 24 and 30, so the problem is `"number"`. The second reply passes. The second question shares no word with any passage, so the model is not called.

## Understand The Problem

- A code such as `S-007` is an exact key: it beats any count of common words.
- Only the sources that the reply names may support it, not everything that was picked.
- The problem goes back to the model, so the second try knows what to mend.

> **Note:** These checks do not prove that an answer is right. They stop invented sources and invented numbers, which are the expensive mistakes here. Step 6 measures the rest.

## Coming Up With The Solution

### Example 1: one question, two rules

The question shares two words with `R2` and one with `R1`, and names no stand: picked are `R2`, `R1`. The reply says 250 and names `R1`, but 250 stands only in `R2`. The problem is `"number"`, although a picked passage has that number. The second reply names `R2` and goes out.

**Why this example?** A right number with a wrong source sends the clerk to the wrong rule, and he cannot check it.

### Brute force

Go over the list again and again for named passages, then for each count of common words. It gives the same three, only with more loops.

### Optimal

Give each passage a key: named or not, minus the common words, its place in the list. Sort, cut at 3. Then loop twice at most: ask with the last problem, check, return if there is none. The check is three questions in the order of the statement, and the numbers are compared as sets of whole numbers.

## Writing The Solution

Read the input, call `answer`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(p · w + p log p) and the extra space is O(p).

Common mistake: Looking for a number as a piece of text. `40` is found inside `1405` and `7` is not found in `007`, so false answers pass and true ones are sent back.

**The model may write the sentence, but code decides whether it has a leg to stand on.**

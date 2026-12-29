## Problem

**Show an answer only with its proof, and give up early and honestly.**

```text
Input
1
{"question": "When is the practical exam?", "floor": 50, "need": 1, "tries": 3, "passages": [{"id": "E-4", "score": 81, "text": "The practical exam is on 12 May, the viva on 14 May."}], "model": [{"answer": "It is on 13 May.", "source": "E-4", "quote": "practical exam is on 12 May"}, {"answer": "It is on 12 May.", "source": "E-4", "quote": "practical exam is on 12 May"}]}

Output
{"asked": [["", ["E-4"]], ["number", ["E-4"]]], "result": {"answer": "It is on 12 May.", "source": "E-4"}}
```

The quote says 12, the answer 13, so the first try fails. The note helps, and the second answer is proved.

## Understand The Problem

- `office` carries the reason. "nothing found" means a missing document, "not proved" a weak prompt: two different repairs.
- The note tells the model what was wrong, so the next try is better than a blind one.
- Same numbers, not same words: the model says a true thing in many ways.

> **Note:** The floor is not a matter of taste. Take fifty old questions, and see at which score wrong passages begin.

## Coming Up With The Solution

### Example 1: a fee that needs two votes

Need 2, tries 3. Try 1 fails its quote: 2 answers missing, 2 calls left, go on. Try 2 is proved. Try 3 fails: 1 missing, 0 calls left. The office gets the question.

**Why this example?** With one more failure at try 2 the work would end there, and the third call would be saved.

### Brute force

If all answers were known in advance, you could judge the whole row and look for the earliest ending: a None, a different number, enough proofs, or one failure too many. It checks the loop well but cannot run live.

### Optimal

Keep the note, the first proved answer and a count. While the missing proofs still fit into the calls left, ask and judge. Leave at once on None, on other numbers, or when the count is reached.

## Writing The Solution

Read the input, call `reply`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k · c) per case, k the calls and c the size of the texts and the extra space is O(c).

Common mistake: Checking the source against everything the search found. The model then "proves" a rule with a passage that was too weak to be shown to it.

**No proof, no answer, and no paid call without a chance.**

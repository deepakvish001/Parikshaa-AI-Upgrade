## Problem

**Keep all versions of the prompts, and with each answer the version that made it.**

```text
Input
1
[["save", "parking", "Parking is free."], ["go_live", "parking", 1], ["use", "a1", "parking"], ["source", "a1"], ["save", "parking", "Parking costs 50 rupees a car."], ["go_live", "parking", 2], ["use", "a2", "parking"], ["source", "a2"], ["answers", "parking", 1]]

Output
[1, "Parking is free.", {"name": "parking", "version": 1}, 2, "Parking costs 50 rupees a car.", {"name": "parking", "version": 2}, ["a1"]]
```

Each answer keeps the version that was live when it was made. So only `a1` promised free parking.

## Understand The Problem

- Saving and going live are two steps, often by two people.
- The same text again is not a new version.
- An answer made again belongs only to its last maker.

> **Note:** In real work you also keep the model's name and its settings with each answer; they change too.

## Coming Up With The Solution

### Example 1: going back to an older version

Version 2 is live and makes `a1`. A complaint comes, and version 1 goes live again. If you now look up the live version for `a1`, you find 1 and blame the wrong text. The note written at the time says 2.

**Why this example?** It shows why the live version is no answer to a question about the past.

### Brute force

Keep a diary of all steps, and for each question read it from the end back to the answer and on to the last release before it. It is right, but every question reads the diary again.

### Optimal

Three dicts: the texts of each name in order, the live number of each name, and for each answer its pair of name and number. `use` writes the pair, `source` reads it, `answers` looks through the pairs.

## Writing The Solution

Make one `PromptBook`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for most steps, O(a) for answers and the extra space is O(s).

Common mistake: Giving a number to every save. After three people have saved the same text, its answers lie under three numbers, and you find only a third of the wrong promises.

**Write it down when it happens; you cannot work it out later.**

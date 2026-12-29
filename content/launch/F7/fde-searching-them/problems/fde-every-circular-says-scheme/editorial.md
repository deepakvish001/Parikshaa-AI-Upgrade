## Problem

**Rank the circulars so that the word that tells them apart decides.**

```text
Input
2
{"circulars": [{"id": "PEN-014", "subject": "Old age pension", "text": "The scheme pays every month."}, {"id": "CYC-002", "subject": "Cycles for girls", "text": "The scheme gives a cycle to every girl."}, {"id": "PON-007", "subject": "Farm ponds", "text": "The scheme pays half the cost of a pond."}], "question": "Which scheme gives a cycle?", "k": 2}
{"circulars": [{"id": "PEN-014", "subject": "Old age pension", "text": "The scheme pays every month."}], "question": "passport renewal", "k": 3}

Output
["CYC-002", "PON-007"]
[]
```

`cycle` and `gives` stand in one circular of 3, so each is worth 3 there. `scheme` is worth 1 everywhere. CYC-002 wins with 8 against 2.

## Understand The Problem

- The weight belongs to a word, and it is the same for all circulars.
- The limit of 3 is for repeats in the text; the 2 for the subject comes on top.
- A word typed twice is still one word.

> **Note:** Real search engines use a smoother formula with logarithms and the length of the text. The two ideas are the same: rare words count more, repeats count less and less.

## Coming Up With The Solution

### Example 1: a helpline with 10 circulars and the question `hostel form`

`form` is in 9 circulars, weight 1. `hostel` is in 2, weight 5. A circular that says `form` six times gets 3. One that says `hostel` once gets 5 and stands above it.

**Why this example?** It shows that one rare word beats many frequent ones.

### Brute force

Read all the words again for every question word and every circular. The numbers are right, but the same text is split many times.

### Optimal

Split each circular once into a counter and a set. For a question word work out its points in every circular; those with points are its holders, and the weight follows. Add, sort by score and then by ID, and cut at `k`.

## Writing The Solution

Read the input, call `search`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(W + q · n) per case, with W words in all circulars and the extra space is O(W).

Common mistake: Testing `word in text` on the whole string. It finds letters, not words, and `pan` is then in every `panchayat`.

**Ask of every word how many documents it rules out.**

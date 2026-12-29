## Problem

**Keep the first of every group of equal questions and count how large the group was.**

```text
Input
1
[{"id": "Q1", "district": "Akola", "text": "White fly on cotton, what to do?"}, {"id": "Q2", "district": "Akola", "text": "When to sow gram"}, {"id": "Q3", "district": "Akola", "text": "white fly on cotton what to do"}]

Output
[{"asked": 2, "id": "Q1"}, {"asked": 1, "id": "Q2"}]
```

Q1 and Q3 become the same words in the same district, so only Q1 stays, asked twice. Q2 is a question of its own.

## Understand The Problem

- `asked` counts the kept question too, so it is at least 1.
- The kept `id` belongs to the first one that came, whatever its capitals look like.
- `district` is part of what makes a question different.

> **Note:** Keep the count. It tells Meera which questions matter most to her farmers, although each has one vote in the test.

## Coming Up With The Solution

### Example 1: three messages about urea

"1-2 kg urea" gives the words 1, 2, kg, urea. "12 kg urea" gives 12, kg, urea, so it is new. "1 2 KG urea." gives 1, 2, kg, urea again, and the first record goes to 2.

**Why this example?** One of these asks about a pinch and the other about a sack, and careless cleaning makes them one.

### Brute force

Compare each question with every kept one, word by word. It is right, but a list of 1000 different questions needs about half a million comparisons.

### Optimal

Clean the text, join the words with one space and put the district beside it. That pair is a key in a dict. A new key gets a record with a count of 1, and a known key only raises its count. One look for each question is enough, and the dict already has the order of arrival.

## Writing The Solution

Read the input, call `keep_one`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) per case and the extra space is O(n).

Common mistake: Deleting the marks. "2.5 ml" then turns into "25 ml", and a question about a dose ten times as strong disappears from the test.

**Clean away only what cannot change the right answer.**

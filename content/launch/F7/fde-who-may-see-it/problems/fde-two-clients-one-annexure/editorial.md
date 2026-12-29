## Problem

**Put the night's questions into few packs, without ever laying two clients' papers side by side.**

```text
Input
1
{"limit": 1200, "files": [{"client": "sugar mill", "name": "lease.pdf", "words": 300}, {"client": "hotel", "name": "bank.pdf", "words": 500}, {"client": null, "name": "court-rules.pdf", "words": 200}], "questions": [{"client": "sugar mill", "id": 1, "files": ["lease.pdf", "court-rules.pdf"]}, {"client": "hotel", "id": 1, "files": ["bank.pdf"]}, {"client": "hotel", "id": 2, "files": ["court-rules.pdf", "will.pdf"]}]}

Output
{"packs": [{"client": "sugar mill", "files": ["court-rules.pdf", "lease.pdf"], "questions": [1], "words": 500}, {"client": "hotel", "files": ["bank.pdf"], "questions": [1], "words": 500}], "refused": [{"client": "hotel", "id": 2, "why": "not found"}]}
```

The mill's pack has its lease and the firm's court rules, 500 words. The hotel's pack has 500 words too. Question 2 of the hotel names a file that is on neither shelf.

## Understand The Problem

- A file is known by owner and name together.
- The firm's own papers are the only ones that may appear in many packs.
- A refusal must not say more than the client could know.

> **Note:** Packs of one client may still mix that client's people. If they have different rights, the border has to be drawn there.

## Coming Up With The Solution

### Example 1: two shops that send their stock sheets to one accountant

Limit 10. Shop A needs `stock` (6 words), shop B `stock` (4 words), then A needs `stock` and `price` (3 words). A's pack grows from 6 to 9, because `stock` is there already. B has its own pack with 4.

**Why this example?** Both traps meet here: one name with two owners, and one file needed twice.

### Brute force

Do the night's work for one client at a time with only their shelf and the firm's, then sort all packs by the question that began them. It cannot mix clients, but it reads the whole list once for each of them.

### Optimal

Store lengths under owner and name. For each question look on the client's shelf and then on the firm's. Refuse what is missing or too long. Join the needed files with those of the client's newest pack; if the sum stays within the limit, add, otherwise begin a new pack.

## Writing The Solution

Read the input, call `pack`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(files + all names in the questions) per case and the extra space is O(files + questions).

Common mistake: Being honest at the wrong place. "You may not see this file" tells the trust that some other client has sent an `annexure-1.pdf`.

**The customer belongs in every key and around every batch.**

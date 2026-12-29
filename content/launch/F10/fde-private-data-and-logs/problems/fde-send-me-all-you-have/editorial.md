## Problem

**Collect everything that belongs to one person from four stores, and keep out what belongs to others or to the staff.**

```text
Input
1
{"card": "LP-9", "staff_only": ["doctor_note"], "stores": {"patients": [{"id": "LP-3", "name": "R. Kamble", "phone": null, "merged_into": "LP-9"}, {"id": "LP-9", "name": "Ravi Kamble", "phone": "5550012345", "merged_into": null}, {"id": "LP-10", "name": "Imran", "phone": "5550067890", "merged_into": null}], "reports": [{"id": "R1", "patient": "LP-3", "test": "TSH", "value": 4, "doctor_note": "nervous, call first"}, {"id": "R2", "patient": "LP-10", "test": "TSH", "value": 2}], "bills": [{"id": "B1", "lines": [{"patient": "LP-9", "test": "HbA1c", "paise": 45000}], "total": 45000}], "messages": [{"id": "M1", "phone": "5550012345", "about": "LP-9", "text": "Your report is ready."}, {"id": "M2", "phone": "5550012345", "about": null, "text": "Lab closed on Friday."}]}}

Output
{"bills": [{"id": "B1", "lines": [{"paise": 45000, "patient": "LP-9", "test": "HbA1c"}], "total": 45000}], "by_hand": [], "messages": [{"about": "LP-9", "id": "M1", "phone": "5550012345", "text": "Your report is ready."}, {"about": null, "id": "M2", "phone": "5550012345", "text": "Lab closed on Friday."}], "patients": [{"id": "LP-3", "merged_into": "LP-9", "name": "R. Kamble", "phone": null}, {"id": "LP-9", "merged_into": null, "name": "Ravi Kamble", "phone": "5550012345"}], "reports": [{"id": "R1", "patient": "LP-3", "test": "TSH", "value": 4}]}
```

LP-3 is merged into LP-9, so its report goes along. Imran's report does not. The message without a card goes to him, because the phone is on his card alone.

## Understand The Problem

- Cards form chains, and he may write with any card of the chain.
- A shared bill is cut to his lines, with a new total.
- A shared phone is no proof, so a person reads those messages.

> **Note:** Before you send anything, make sure that the letter really came from Ravi. Otherwise the export itself is the leak.

## Coming Up With The Solution

### Example 1: a wife and a husband on one phone

Ravi's cards are A and B, and B is merged into A. Phone 1 is on B, and also on Sunita's card C. A message to phone 1 without `about` is on both sides, so its ID goes to `by_hand`. If C had no phone, it would be his.

**Why this example?** The same message changes its place because of a card that is not his.

### Brute force

Start with his card and join neighbours until the set stops growing, then look through all patients for every message. It is right, only slower.

### Optimal

Find the last card of each card; equal ends mean the same person. Build the two sets of phones once. Then each store is one walk with one question, and every record is rebuilt without the staff's fields.

## Writing The Solution

Read the input, call `export_for`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(p² + n) per case and the extra space is O(p).

Common mistake: Finding his messages by phone. It works for most people, and it tells a husband that his wife's report is ready.

**First who he is, then what is his in each record.**

## Problem

**List the amounts and times in a reply that the facts of the case do not contain.**

```text
Input
2
{"reply": "We will pay Rs. 5,00,000 within 2 days.", "facts": {"rupees": [300000], "hours": [360]}}
{"reply": "Your cover is Rs 3 lakh. A claim takes up to 15 days!", "facts": {"rupees": [300000], "hours": [360]}}

Output
[{"rupees": 500000}, {"hours": 48}]
[]
```

5,00,000 is 500,000 rupees and 2 days are 48 hours. The facts hold 300,000 and 360, so both claims are reported.

## Understand The Problem

- The facts are in one unit each, the reply in many. Bring the reply to the facts, never the other way round.
- "Not backed" does not mean false. It means that nobody has given us this number.
- Order and repeats stay, so that a person can follow the list beside the reply.

> **Note:** The usual next step is to ask the model once more with the list of unbacked numbers, and to hand over to a person if that fails.

## Coming Up With The Solution

### Example 1: a reply about a knee operation

"Do you have the bill of Rs. 90,000? We pay Rs 1.2 lakh in 3 weeks." The first sentence is a question. The second gives 120,000 rupees and 504 hours. With the facts 120000 and 336, only the 504 hours are returned.

**Why this example?** It has the dot after `Rs`, a question, a decimal and a week in a single reply.

### Brute force

Split into words by hand and look one word back and one ahead, with a table of units. It works, and each new way of writing needs another branch.

### Optimal

Remove the dot of `Rs.`, cut into sentences, drop the questions. One pattern finds both kinds of claims in their order. Each is turned into whole rupees or hours, with exact decimals, and looked up in its list.

## Writing The Solution

Read the input, call `unbacked`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) per reply and the extra space is O(n).

Common mistake: Asking whether the text "5,000" stands somewhere in the facts. It also stands in 25,000, and it does not stand in 5000.

**Compare values, not spellings.**

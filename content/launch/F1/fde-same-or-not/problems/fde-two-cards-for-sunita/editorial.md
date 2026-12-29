## Problem

**Build one card from several copies, each field by the rule that suits it.**

```text
Input
1
{"copies": [{"id": "shop-12", "updated": "2026-02-10", "name": "Sunita Devi", "phone": "9820012345", "email": null, "since": "2024-06-01", "may_message": true}, {"id": "camp-7", "updated": "2026-05-02", "name": "S. Devi", "phone": "9000011111", "email": null, "since": "2026-05-02", "may_message": null}]}

Output
{"email": null, "from": {"email": null, "name": "shop-12", "phone": "camp-7"}, "may_message": true, "name": "Sunita Devi", "phone": "9000011111", "since": "2024-06-01"}
```

The phone comes from the newer camp card, the name and the first visit from the older shop card.

## Understand The Problem

- An empty text is not newer information. It only means that nobody typed anything.
- "Newest" is asked among the cards that have a value for this one field.
- `from` lets the shop answer "who told you this number?" months later.

> **Note:** Consent is not a field like the others. If one card says no, sending messages is a complaint waiting to happen, however new the other card is.

## Coming Up With The Solution

### Example 1: three cards, three winners

Card a is the newest and has a phone but the name `U.`. Card b is older and has the only email. Card c has no date but the name `Usha Kale`. The result takes the phone of a, the email of b and the name of c.

**Why this example?** No single card was good enough, so keeping one of them would always lose something.

### Brute force

For every field take each card and ask whether another one beats it. With 12 cards that is quick, but the rule for ties is written in many places and easily goes wrong.

### Optimal

Write one helper that reads a value without its spaces. For each field first drop the cards with no value, then take the largest by the field's own key: the date, or length and date for the name. A maximum that returns the first of equals gives the tie rule for free.

## Writing The Solution

Read the input, call `merge_cards`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(c) per case and the extra space is O(c).

Common mistake: Checking only for `None`. Sheets send empty text for an empty cell, so the newest card wipes out a good phone.

**Decide field by field, and remember where each value came from.**

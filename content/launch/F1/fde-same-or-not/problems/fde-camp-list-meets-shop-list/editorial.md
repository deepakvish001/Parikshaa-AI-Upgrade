## Problem

**Find a patient among the customers, strongest field first, and never lose what an earlier step found.**

```text
Input
1
{"patients": [{"id": "c1", "phone": "9820012345", "email": "asha@mail.example", "name": "asha rao", "city": "satara"}, {"id": "c2", "phone": "9000000001", "email": "lata@mail.example", "name": "lata kale", "city": "karad"}, {"id": "c3", "phone": "9000000002", "email": "om@mail.example", "name": "om patil", "city": "wai"}], "shop": [{"id": "s1", "phone": "9820012345", "email": "a.rao@mail.example", "name": "asha s rao", "city": "satara"}, {"id": "s2", "phone": "9111111111", "email": "lata@mail.example", "name": "lata kale", "city": "pune"}]}

Output
{"how": "phone", "ids": ["s1"], "patient": "c1"}
{"how": "email", "ids": ["s2"], "patient": "c2"}
{"how": "new", "ids": [], "patient": "c3"}
```

c1 is settled by the phone and c2 by the email. No step finds anybody for c3, so this is a new customer.

## Understand The Problem

- One fit ends the search. Several fits only make it smaller.
- No fit in a step is silence, not a "no": people change their email.
- `ask` names the people to ask about, so the front desk does not begin from zero.

> **Note:** Count how many patients each step settled. When most come from "name and city", tell the manager that the match is weak.

## Coming Up With The Solution

### Example 1: a brother and a sister with one phone

The phone fits s1 (Asha) and s2 (Usha). The email fits nobody among them, so both stay. The name `usha rao` with the city fits s2 alone.

**Why this example?** If the email step had thrown the two away, the name would have searched the whole town again.

### Brute force

Follow the three steps as a tree of cases, each calling the next with its own list. It is right, but the rules for the end stand far away from the step that caused them.

### Optimal

Keep a single list of candidates. In each step skip it if the patient lacks the field. Otherwise pick the fits. One: return it. Two or more: they are the new list. None: leave the list alone. At the end a flag says whether the list was ever narrowed.

## Writing The Solution

Read the input, call `find_customer`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(s) per patient and the extra space is O(s).

Common mistake: Comparing `None` with `None`. Half of a camp's patients have no email, so they all fit all customers without one.

**A later field may choose among the candidates, but it may not bring back those who are out.**

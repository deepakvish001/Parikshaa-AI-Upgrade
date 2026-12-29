## Problem

**Ask, check, and ask again with the model's own answer and the errors, at most `max_tries` times.**

```text
Input
1
{"message": "Hotel in Goa from 14 March for two", "max_tries": 3, "first": "{\"kind\": \"hotel\", \"city\": \"Goa\", \"travellers\": \"two\", \"date\": \"2027-03-14\"}", "fixes": {"travellers": [2]}}

Output
{"answer": {"errors": [], "request": {"city": "Goa", "date": "2027-03-14", "kind": "hotel", "travellers": 2}}, "told": [[], ["travellers: must be a whole number from 1 to 9"]]}
```

One field is wrong, one line names it, and the second reply is good. `told` is empty for the first call because nothing was wrong yet.

## Understand The Problem

- An error is a line for the model as well as for you: the field and the rule.
- The first call counts as a try.
- `None` as the request says clearly that a person must look.

> **Note:** Write the errors as you would to a new colleague. "Invalid input" helps nobody; "must be a whole number from 1 to 9" does.

## Coming Up With The Solution

### Example 1: a talk that needs three calls

The first reply is `Sure!`. Error: must be one JSON object. The second reply is an object with 12 travellers. Error: 1 to 9. The third call sends the second reply and only this error, not `Sure!`. The third reply has 9 travellers and is returned.

**Why this example?** It has both kinds of errors, and it shows what is left out of the third call.

### Brute force

Work out all replies up to the limit first and then look for the first good one. That gives the right answer here, but in life every one of those calls costs time and money.

### Optimal

One loop with `max_tries` turns. Turn every bad reply into a list of errors, also the reply that cannot be read, so that there is only one path. No errors: return. Otherwise build three messages from the customer's text, the last reply and the errors.

## Writing The Solution

Read the input, call `get_request`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k · s) per case and the extra space is O(s).

Common mistake: Catching only the error of `json.loads`. The reply `null` is read without trouble, and then the check breaks on it in the middle of the night.

**A second try is worth its price only if it knows more than the first.**

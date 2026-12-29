## Problem

**Decide from the status and the body whether one enquiry was really stored.**

```text
Input
3
{"status": 200, "body": "{\"success\": true, \"enquiry_id\": 5012}"}
{"status": 200, "body": "{\"success\": false, \"errors\": [{\"code\": 14, \"message\": \"project is closed\"}]}"}
{"status": 503, "body": "Service down"}

Output
{"saved": 5012}
{"problem": "project is closed"}
{"problem": "HTTP 503"}
```

5012 is stored. The second reply hides a refusal inside a 200, and the third never got as far as the enquiry.

## Understand The Problem

- `success` can be missing, a boolean, or a word.
- An empty `errors` list is good news written in a clumsy way.
- `enquiry_id` is the proof: without it nobody can look the enquiry up.

> **Note:** After such a fix, run it over last week's saved replies. The list of problems is what the manager is waiting for.

## Coming Up With The Solution

### Example 1: a reply from an older office

Status 200, body with `errors` empty and `enquiry_id` 31. No `success`, so nothing says no. No errors. The number is there: saved, 31. Take the number away and the same reply becomes `no enquiry number`.

**Why this example?** It shows that a missing flag is not a refusal, but a missing number is a problem.

### Brute force

Collect every reason against the enquiry with a rank and report the first by rank. It works, but it looks at things that no longer matter.

### Optimal

Go down the rules and return at the first problem. Turn the flag into a small text, so `False` and `"false"` meet. Turn a missing list into an empty one. Compare the number with `None`.

## Writing The Solution

Read the input, call `read_reply`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Writing `if data["success"]`. The text `"false"` is not empty, so Python takes it as true, and the enquiry is lost again.

**A 200 means that you were heard; only the body says that they agreed.**

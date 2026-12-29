## Problem

**Turn any answer into "no error" or into one error with a code, a message and whether to try again.**

```text
Input
3
{"status": 404, "body": "{\"error\": {\"code\": \"NO_WAGON\", \"message\": \"No empty wagon at Barkuhi\"}}"}
{"status": 422, "body": "{\"errors\": [{\"field\": \"to\", \"reason\": \"is empty\"}, {\"field\": \"wagons\", \"reason\": \"must be 1 to 58\"}]}"}
{"status": 503, "body": "{\"error\": \"Closed for the night\"}"}

Output
{"again": false, "code": "NO_WAGON", "message": "No empty wagon at Barkuhi"}
{"again": false, "code": "CHECK_FIELDS", "message": "to: is empty; wagons: must be 1 to 58"}
{"again": true, "code": "HTTP_503", "message": "Closed for the night"}
```

The three answers of sample 1 have three forms and come out in one. Only the last status is worth another try.

## Understand The Problem

- The order of the forms matters when one body fits two of them.
- A status of 200 does not prove success, and `"error": null` does not prove failure.
- A page of HTML is normal when a gateway answers in place of the program.

> **Note:** Write the raw body to the log too. The clerk needs one line, but you will need the original.

## Coming Up With The Solution

### Example 1: a gateway page and an old refusal

Status 504 with `<html>`: the text is not JSON, so no form fits, and 504 is not good. The code becomes `HTTP_504`, and `again` is true. Status 200 with `{"ok": false}`: form 4 fits. There is no reason, so the message is `no message given`.

**Why this example?** One is an error by its status alone, the other by its body alone.

### Brute force

Try all four forms, collect those that fit in a list, and take the first. It does a little more work than needed, but the order stands there in plain sight.

### Optimal

Parse once, and treat everything that is not an object as an empty one. Walk down the forms and only pick the raw code and message. Fill in the missing texts at one place at the end, so no form can forget it.

## Writing The Solution

Read the input, call `read_error`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(b) for a body of b letters and the extra space is O(b).

Common mistake: Asking `"error" in answer`. Many good answers carry the name with null under it, and then every successful booking is shown as failed.

**Many forms may come in at the border, but only one goes further.**

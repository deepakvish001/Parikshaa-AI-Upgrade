## Problem

**Reuse the model's answers without giving anyone a text written from files closed to them.**

```text
Input
1
{"k": 2, "people": {"nikhil": ["@juniors"], "omar": ["@juniors"]}, "parts": [{"id": "F-1/1", "rev": 1, "text": "lease signed by Mr Dey", "readers": ["@juniors"]}, {"id": "F-1/2", "rev": 3, "text": "lease ends in May", "readers": ["@juniors"]}], "finds": {"who signed the lease": ["F-1/1"], "when does it end": ["F-1/2", "F-1/1"]}, "steps": [{"who": "nikhil", "ask": "who signed the lease"}, {"who": "nikhil", "ask": "when does it end"}, {"who": "nikhil", "ask": "who signed the lease"}]}

Output
{"calls": 2, "replies": ["answer 1 from F-1/1.1", "answer 2 from F-1/2.3, F-1/1.1", "answer 1 from F-1/1.1"]}
```

The same person asks the same question twice, and the same part `F-1/1` with `rev` 1 is found. The model would get exactly the same, so its text is reused.

## Understand The Problem

- The two phone calls have one cause: the text was saved under the question alone.
- Rights are cheap to check, so they are checked each time.
- Two juniors share one text; that is what saving is for.

> **Note:** `No file found` is not worth saving. It costs nothing, and it is true only for this person at this moment.

## Coming Up With The Solution

### Example 1: a hospital helper, a ward nurse and a surgeon

`k` is 2 and three notes are found: A (surgeons), B (all), C (all). The nurse's parts are B and C, the surgeon's A and B: two keys, two calls. A second nurse gives B and C again: no call.

**Why this example?** The cut to `k` comes after the rights, so the lists differ in more than the closed note.

### Brute force

Write down every list the model ever got, and compare the new list with all of them. This gives the right replies, but the pile grows with every question.

### Optimal

Ask `find`, keep what the person may read, cut to `k`. If nothing is left, say so. Otherwise build a key from the question and each part's `id` and `rev`, look it up in the dict, and call the model only when it is not there. One look replaces the pile.

## Writing The Solution

Read the input, call `answer`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(parts found) per question and the extra space is O(answers saved).

Common mistake: Checking on a saved answer only whether the person may read its sources. That stops the leak, but the partner still gets a text that was written without her files.

**Save the answer under what the model saw, and check at each question what this person may see.**

## Problem

**Share an answer exactly when the model would have seen the same thing, and use an old one only when the model fails.**

```text
Input
1
{"fresh": 300, "stale": 3600, "msgs": [{"id": 1, "at": 0, "passenger": "Asha", "question": "Where is my bag?", "facts": {"tag": "XK4471", "city": "Leh"}, "lang": "en", "prompt": "v7", "model": "large"}, {"id": 2, "at": 200, "passenger": "Asha", "question": "where is\nmy BAG? ", "facts": {"tag": "XK4471", "city": "Leh"}, "lang": "en", "prompt": "v7", "model": "large"}, {"id": 3, "at": 900, "passenger": "Asha", "question": "Where is my bag?", "facts": {"tag": "XK4471", "city": "Leh"}, "lang": "en", "prompt": "v7", "model": "large", "down": true}]}

Output
{"calls": 2, "replies": [{"from": "model", "text": "answer 1"}, {"from": "saved", "text": "answer 1"}, {"from": "old", "text": "answer 1"}]}
```

The question at 200 is the same but for spaces and capitals. At 900 the answer is too old to go first, but good enough when the model is down.

## Understand The Problem

- `facts` keeps one passenger's bag away from another passenger.
- When the bag moves, the facts change, and so the old answer is not found any more. No clearing is needed.
- `fresh` saves money, `stale` saves the evening. They are two limits.

> **Note:** Tell the passenger when an answer is old. A saved text without its age is a small lie.

## Coming Up With The Solution

### Example 1: a new prompt on a Tuesday

Version v8 of the prompt goes live at 12 noon. The question from 11:59 was saved with v7. At 12:01 the same words come with v8: another key, a new call. If v8 is taken back at 12:10, the v7 answer is found again and is 11 minutes old.

**Why this example?** It shows that the version in the key makes both the release and the way back clean.

### Brute force

Keep a list of all written answers and compare the five parts with each. It is right, but it looks at the whole list for each message.

### Optimal

Tidy the question, put the five parts into one list and write it as JSON with sorted keys. That text is the key. Save the text together with `at`. Read once: fresh goes back at once, otherwise ask the model, and only if it fails look at the same saved row again with the longer limit.

## Writing The Solution

Read the input, call `answer`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m) per case and the extra space is O(m).

Common mistake: Adding the passenger "to be safe". It hides the missing facts, and every general question is then paid for again and again.

**The key is a promise: the same key, the same prompt.**

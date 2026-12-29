## Problem

**Use the second provider only when it can help, and speak its language.**

```text
Input
2
{"system": "Be kind.", "room": 40, "turns": [{"who": "passenger", "text": "My bag XK4471 is lost."}, {"who": "helper", "text": "It is in Goa."}, {"who": "passenger", "text": "Please hurry."}, {"who": "passenger", "text": "My sitar is in it."}], "main": {"error": "timeout"}, "second": {"text": "It flies tonight."}}
{"system": "Be kind.", "room": 40, "turns": [{"who": "passenger", "text": "Where is my bag?"}], "main": {"text": "In Leh."}, "second": {"error": "down"}}

Output
{"alert": false, "by": "second", "sent": [{"content": "Be kind.\n\nMy bag XK4471 is lost.", "role": "user"}, {"content": "It is in Goa.", "role": "model"}, {"content": "Please hurry.\nMy sitar is in it.", "role": "user"}], "text": "It flies tonight.", "why": null}
{"alert": false, "by": "main", "sent": null, "text": "In Leh.", "why": null}
```

A timeout moves the chat to the second provider, with two texts of the passenger joined. A text from the main one ends the work at once.

## Understand The Problem

- The kind of error decides, not the fact that there was one.
- The instruction must arrive, or the second model promises things the airline never allowed.
- `alert` is a message to us, `why` is a message to the app.

> **Note:** Run your test set on the second provider before you need it. A model that never saw your prompt will not behave the same.

## Coming Up With The Solution

### Example 1: a chat with three messages and little room

The system text has 5 words, and the messages are user 6, model 4, user 3. The room is 12 and there are 18 words. Without the first there are 12, which fits, but the list begins with `model`. Without that too, 8 words are left: system and the last question.

**Why this example?** It shows that both conditions belong into one loop. Fixing one can break the other.

### Brute force

Try each possible beginning from the oldest on, and take the first list that has the right role in front and fits.

### Optimal

Three heaps of errors come first. Then join the turns, count the words of the system text and all messages, and drop from the front while the count is too high or a `model` message stands first. What is left gets the system text, and one call is made. The alert is carried through every way out.

## Writing The Solution

Read the input, call `ask_with_backup`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) per case and the extra space is O(n).

Common mistake: Sending everything on. After `refused`, the second provider may write just what the first had good reason not to.

**A second provider is a second contract: another form, another limit, the same rules.**

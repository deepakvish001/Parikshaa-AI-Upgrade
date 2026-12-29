## Problem

**Send as much of the end of a chat as fits, and carry the facts of the rest.**

```text
Input
2
{"system": "Be short.", "turns": [{"role": "user", "content": "Hello, a sangeet on 12 May for 300 guests. Is the garden free, and how late may the band play?", "facts": {"date": "12 May", "guests": "300"}}, {"role": "assistant", "content": "The garden is free. The band may play till ten.", "facts": {}}, {"role": "user", "content": "And the stage?", "facts": {}}], "limit": 40}
{"system": "Be short.", "turns": [{"role": "user", "content": "Any lift?", "facts": {}}], "limit": 12}

Output
[{"content": "Be short.\nLeft out: 2 messages. Known so far: date = 12 May; guests = 300.", "role": "system"}, {"content": "And the stage?", "role": "user"}]
[{"content": "Be short.", "role": "system"}, {"content": "Any lift?", "role": "user"}]
```

In case 1 the long first message goes, but its date and its number of guests stay in the note.

## Understand The Problem

- Turns go in pairs, so that the rest begins with the user.
- The newest word of the guest wins: inside the line, and against the line.
- The line is a part of what you pay for.

> **Note:** In real work the facts come from a small extraction step after each message, or from the booking form.

## Coming Up With The Solution

### Example 1: a chat that is one token too long

Three short messages cost 20 with the note, and the limit is 19. Leaving out two saves 9 tokens, but the line about them and the date costs 12. So nothing fits, and a person takes over. A program that forgets the line counts 11 and really sends 23.

**Why this example?** It shows that the line must be measured together with the rest.

### Brute force

Build the answer for each possible beginning, keep those within the limit, and take the longest. It is right and simple; it only builds more lists than needed.

### Optimal

Try the beginnings from the oldest one: 0, 2, 4 … turns left out. For each, gather the facts of the turns that go, remove those that a kept turn names, build the messages and ask `cost`. The first list that fits keeps the most turns, so return it.

## Writing The Solution

Read the input, call `fit`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^2) per case and the extra space is O(n).

Common mistake: Walking from the newest message backwards and stopping at the first list that is too long. With one message more the line about facts may be shorter, and then more fits again.

**What you cut from a chat must leave its facts behind.**

## Problem

**Show a growing reply as early as possible without ever showing a forbidden phrase.**

```text
Input
2
{"phrases": ["will be paid"], "pieces": ["Your claim wi", "ll be pa", "id tomorrow.", " Bye"]}
{"phrases": ["will be paid"], "pieces": ["Your claim wi", "ll be re", "ad today"]}

Output
{"end": "", "shown": ["Your claim ", "", "", ""], "stopped": true}
{"end": "", "shown": ["Your claim ", "will be re", "ad today"], "stopped": false}
```

`wi` stays back in both cases. The next pieces settle whether it was the phrase or only "will be read".

## Understand The Problem

- What was shown cannot be taken back, so the decision must fall before a letter goes out.
- Waiting costs too: text that is certainly harmless must not be held.
- The end of the reply is an event of its own. The last words wait for it.

> **Note:** In a real chat the model's request is cancelled at the stop, and the member gets a prepared text in place of the rest.

## Coming Up With The Solution

### Example 1: a phrase that begins twice

The phrase is "to be sent". The reply grows: "to be to". From the first "to" it no longer fits, so "to be " goes out letter by letter. The second "to" fits again and is held. Then " be sent." comes, and the dot settles it: nothing after "to be " is shown.

**Why this example?** The text that fails as a whole still holds a new beginning at its end.

### Brute force

After each piece search the whole reply so far for phrases and for growing ones, and return what is new. This is right, but a long reply is read again for every piece.

### Optimal

Go character by character with a held text and the last shown letter. A character that is no letter may complete a phrase: then stop. Otherwise add it and let letters go from the front until the rest begins a phrase at the start of a word. The held text is never longer than the longest phrase.

## Writing The Solution

Make one `Guard`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · p) for n characters and p phrases and the extra space is O(m) for a longest phrase of m letters.

Common mistake: Letting all held text go when it stops fitting. The new beginning goes with it, and the phrase stands on the screen.

**Hold back what can still turn bad, and nothing else.**

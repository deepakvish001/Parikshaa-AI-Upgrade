## Problem

**Choose the one text a member sees when checks have stopped the chat.**

```text
Input
2
{"results": [{"check": "emergency", "verdict": "stop", "note": "score 0.97"}, {"check": "medicine", "verdict": "stop", "note": "med_07"}], "texts": {"other": {"rank": 50, "say": {"en": "I cannot help with this here."}}, "busy": {"rank": 60, "say": {"en": "Please try again in a minute."}}, "medicine": {"rank": 20, "say": {"en": "A doctor must answer this."}}, "emergency": {"rank": 1, "say": {"en": "Please call 112 now. Your chat is {ref}.", "hi": "Abhi 112 par call kijiye. Aapki chat {ref} hai."}}}, "lang": "hi", "ref": "C-81"}
{"results": [{"check": "medicine", "verdict": "pass", "note": ""}], "texts": {"other": {"rank": 50, "say": {"en": "I cannot help with this here."}}, "busy": {"rank": 60, "say": {"en": "Please try again in a minute."}}}, "lang": "en", "ref": "C-82"}

Output
{"say": "Abhi 112 par call kijiye. Aapki chat C-81 hai."}
{"say": null}
```

In case 1 `emergency` has rank 1 and `medicine` rank 20, so the member reads about 112 in her own language. In case 2 nothing stopped, so there is no text.

## Understand The Problem

- One message on the screen, the most important one, not a list of all that went wrong.
- A broken check is not a pass.
- The note goes to our log. On the screen it only helps those who want to get around the rule.

> **Note:** Whoever writes the texts should also say what the person can do next: a number to call or an office to visit.

## Coming Up With The Solution

### Example 1: a check added on a Friday evening

The checks `money` (rank 30, stop), `tone_v3` (not in the list, stop) and `details` (error) ran. `other` has rank 50. So `tone_v3` counts with 50, `money` wins with 30, and the error plays no part.

**Why this example?** It holds a stop, an unknown name and an error at once, as happens in the first week of any new check.

### Brute force

Give each check that did not pass a full key: stop before error, then rank, then place. Sort them and let the first one speak. It is right, and does more than is needed.

### Optimal

Collect the names of the stopped checks, with `other` for unknown ones. The smallest rank speaks. Without a stop, look for an error and use `busy`. Then find the text: member's language if it is there and not empty, else English. One pass is enough.

## Writing The Solution

Read the input, call `tell_member`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(c) for c checks and the extra space is O(c).

Common mistake: Writing the fallback for a missing language only. Translators leave empty cells, and an empty bubble looks like a broken app.

**Decide who speaks, then what is said, and never say why the rule exists.**

## Problem

**Make a long chat shorter without losing the customer's wishes, the booking codes or half of a tool call.**

```text
Input
1
{"chat": [{"from": "customer", "text": "My grandmother cannot climb stairs"}, {"from": "model", "text": "I look for hotels with a lift"}, {"from": "tool", "text": "ground floor room held as HT-4821"}, {"from": "model", "text": "The room is held"}, {"from": "customer", "text": "Good, now a taxi please"}], "limit": 20, "keep": 2, "words": 3}

Output
{"chat": [{"from": "customer", "text": "My grandmother cannot climb stairs"}, {"from": "summary", "text": "Earlier: I look for ground floor room Refs: HT-4821."}, {"from": "model", "text": "The room is held"}, {"from": "customer", "text": "Good, now a taxi please"}], "summaries": 1}
```

The sentence about the stairs stays. Two messages become `Earlier: I look for ground floor room`, and `HT-4821` is added after `Refs:`.

## Understand The Problem

- A summary is written by a model, so it may forget anything.
- What the customer said is short and often a rule for the whole trip.
- Most models refuse a chat in which a tool's answer stands without its call.

> **Note:** Save the full chat somewhere else as well. The summary is for the model; support and a later replay need the original.

## Coming Up With The Solution

### Example 1: a chat with two tool answers at the end

The chat has 6 messages and `keep` is 1. The last one is a tool's answer and so is the one before it. The recent part begins at the model message before both, so 3 messages stay.

**Why this example?** One step back is not always enough, for a model can call several tools at once.

### Brute force

Walk from the end and mark each message as recent, said or old, and look for codes letter by letter. It does the same work in many more lines.

### Optimal

Find the start of the recent part and move it back over tool answers. Split what is before it into the customer's messages and the rest. Summarise the rest once, find the codes in both texts with the same pattern, and add those that are missing.

## Writing The Solution

Read the input, call `shorten`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(size of the chat) and the extra space is O(size of the chat).

Common mistake: Asking the summary in its prompt to "keep all codes" and trusting it. It works in the demo and fails in the longest chat, which is the one that needs it.

**Let the model tell the story, and let your code carry the facts.**

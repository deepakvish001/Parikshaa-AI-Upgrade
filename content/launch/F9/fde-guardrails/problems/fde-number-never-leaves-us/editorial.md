## Problem

**Let the model work with tags, and let the member see real values, for a whole chat.**

```text
Input
1
{"messages": ["Call 98765 43210 about my claim", "Yes, 98765 43210. Or mail meera@post.in"], "replies": ["We will call [PHONE_1].", "Noted: [PHONE_1] and [EMAIL_1]."]}

Output
{"seen": ["We will call 98765 43210.", "Noted: 98765 43210 and meera@post.in."], "sent": ["Call [PHONE_1] about my claim", "Yes, [PHONE_1]. Or mail [EMAIL_1]"]}
```

The same number stands in both messages and gets one tag. The replies come back with the values in place of the tags.

## Understand The Problem

- The tag tells the model what kind of thing it is, and whether it is the same one as before.
- The table of tags belongs to the chat and stays with us.
- A made-up number in a reply is dangerous: the member may call it.

> **Note:** Look at your own logs as well. The text **before** hiding must not be written there, or the number has left the house by another door.

## Coming Up With The Solution

### Example 1: a daughter who writes for her father

She writes "Papa 60000 44444, me 60000 55555". The model reads tags 1 and 2 and answers "Call [PHONE_2] first, [EMAIL_1] later". Tag 2 becomes 60000 55555. No email was ever given, so the last tag is shown as `[hidden]`.

**Why this example?** It has a value that must come back and a tag that means nothing.

### Brute force

Keep all messages and build the table again from the first one for each reply. The result is the same, but a long chat is read again and again.

### Optimal

Keep two dicts: the plain form of a detail to its tag, and the tag to the first writing. On the way out swap each found detail and give new ones a free number. On the way back hide what the model made up, then fill in the tags in one pass, so that a value just put in is never touched again.

## Writing The Solution

Make one `Desk`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) for each message of n letters, beside the search for a free number and the extra space is O(d) for d details.

Common mistake: Filling in the values first and hiding afterwards. The search then finds the member's own phone and hides it.

**Hide on the model's own text, fill in last, and keep the table as long as the chat.**

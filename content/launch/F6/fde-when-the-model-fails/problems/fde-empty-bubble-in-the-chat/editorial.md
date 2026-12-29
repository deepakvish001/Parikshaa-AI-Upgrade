## Problem

**Decide for each reply whether to show it, to ask again, or to call a person.**

```text
Input
1
{"phrases": ["i can't help", "i am unable to"], "replies": [{"stop": "end", "text": " Your bag is in Pune.\n"}, {"stop": "end", "text": ""}, {"stop": "end", "text": "Sorry, I can't help with medicine."}, {"stop": "refused", "text": "Your bag"}, {"stop": "end"}]}

Output
[{"do": "show", "text": "Your bag is in Pune."}, {"do": "again"}, {"do": "person"}, {"do": "person"}, {"do": "again"}]
```

One reply is a real answer, two hold nothing, one says no in words and one says no in its stop word.

## Understand The Problem

- `stop` speaks before the text: half a sentence before a refusal is no answer.
- "Nothing" has many forms, and `None` is only one of them.
- A model says no at the beginning. Later on, "I can't" is mostly an honest limit.

> **Note:** Keep the counts of the three results. When `again` rises in one hour, the provider has a problem, although no call has failed.

## Coming Up With The Solution

### Example 1: a night at the bag desk in Nagpur

Take the text "OK! I cannot help". The stop word is `end`, there are letters, and the first sentence is only "OK". With the phrase `i cannot help` the reply is still shown. Without the "OK!" it would go to a person.

**Why this example?** It shows how much hangs on where the first sentence ends, so that rule must be written down with the customer.

### Brute force

Cut the first sentence with a pattern and try every phrase at each place in it. The texts are short, so this is quick enough too.

### Optimal

Follow the four rules from top to bottom and return at the first that fits. One test, "is there any letter or digit", covers every kind of emptiness. For the phrase, work on a copy in small letters with straight apostrophes, and cut that copy at the first end mark. The text to show comes from the original.

## Writing The Solution

Read the input, call `sort_reply`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · p) per reply and the extra space is O(n).

Common mistake: Testing `if not text`. Dots, an empty code fence and an unseen character all pass this test and reach the passenger.

**A reply is an answer only after you have looked at it.**

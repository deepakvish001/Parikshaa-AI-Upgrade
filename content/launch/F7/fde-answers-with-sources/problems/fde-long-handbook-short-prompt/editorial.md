## Problem

**Share a fixed number of words so that every part is heard and little is wasted.**

```text
Input
1
{"budget": 500, "fixed": 300, "parts": [{"name": "exam", "percent": 50, "passages": [{"rule": "E-7", "words": 59}, {"rule": "E-9", "words": 79}, {"rule": "E-2", "words": 60}]}, {"name": "hostel", "percent": 50, "passages": [{"rule": "H-4", "words": 39}]}]}

Output
{"free": 20, "take": {"exam": ["E-7", "E-9"], "hostel": ["H-4"]}}
```

Both parts get 100. The exam part uses 60, the hostel part 40, and the pot of 100 then holds the 80 words of `E-9`.

## Understand The Problem

- `fixed` comes off first: a prompt without room for the answer is useless.
- The one extra word for the number counts in both rounds.
- `percent` need not add up to 100; what is given to nobody lands in the pot.

> **Note:** Real models count tokens, not words. The sharing stays the same, only the counting changes.

## Coming Up With The Solution

### Example 1: exam rules and one short notice

Rest 50, shares of 50 and 50 percent. Exam passages cost 20 and 25, the notice costs 10. In round 1 the exam part takes 20 of its 25, the notice 10. The pot is 20, and 25 does not fit. 20 words stay free.

**Why this example?** Something is left over although a passage waits: passages are never cut.

### Brute force

For every part try each length of its beginning, add up the cost, and keep the longest that fits. Then do it again with the pot. The sums are worked out again and again.

### Optimal

Keep for each part the list of taken rules; its length says where to go on. One helper takes passages while they fit into a given room. Call it with the own rooms, then with what is left of the pot.

## Writing The Solution

Read the input, call `share_words`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) per case and the extra space is O(n).

Common mistake: Leaving out the second round. A question that needs only hostel rules then gets a third of the words that were paid for.

**Promise each part a minimum, and pool the rest.**

Search circulars so that phrases with the same meaning count as the same thing.

Clerks write *BPL card* or *yellow card*, the circulars say "below poverty line card", and the search finds nothing. So the clerks wrote down `groups`: each group is a list of phrases that mean the same. A **phrase** is one or more words in a row, and no phrase is in two groups.

**Write `search(circulars, groups, skip, question, k)`.** Each circular has `id`, `date` and `text`.

First turn the question into **things** to look for, from left to right. At each place:

- if phrases of `groups` begin here, take the **longest**. The thing is its **whole group**. Go on after the phrase;
- otherwise the thing is this one word, unless it is in `skip` (words like `the` and `for`).

A circular holds a thing if its text has the word, or **any** phrase of the group, as whole words in a row. Its score is the number of **different** things that it holds: `bpl` and `below poverty line` together are one.

**Return `[id, score]` for the `k` best circulars with a score above 0:** highest score first; with equal scores the **newer** date first; with equal dates the smaller `id` first.

The starter's `words(text)` gives the words in small letters, without the marks around them. The phrases and `skip` are in small letters already.

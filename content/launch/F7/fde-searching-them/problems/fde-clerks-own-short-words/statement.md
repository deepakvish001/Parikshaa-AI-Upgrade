At the block office nobody says "below poverty line card". They write *BPL card*, or *yellow card*, and "last kist" is the final instalment. The circulars use the long words, so the clerks' questions find nothing. On your first day you asked the clerks to write down which phrases mean the same. This list is `groups`.

A **phrase** is one word or several words in a row. Each group is a list of phrases that mean the same thing. No phrase is in two groups.

**Write `search(circulars, groups, skip, question, k)`.** First turn the question into **things** to look for. Read its words from left to right. At each place:

- if one or more phrases of `groups` begin here, take the **longest** of them. The thing is its **whole group**. Go on after the phrase;
- otherwise the thing is this one word, unless the word is in `skip` (words like `the` and `for`). Go on with the next word.

Each circular has `id`, `date` and `text`. It holds a thing if its text has the word, or **any** phrase of the group, as whole words in a row. Its score is the number of **different** things that it holds: a circular that says both `bpl` and `below poverty line` still has one thing.

Return `[id, score]` for the `k` best circulars with a score above 0: highest score first; with equal scores the **newer** date first; with equal dates the smaller `id` first.

The starter gives you `words(text)`: the words in small letters, without the marks around them. The phrases and `skip` are in small letters already. The program around your function prints your list.

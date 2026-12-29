A string `s` of small letters is given. A **phrase** is any non-empty block of neighbouring letters of `s`.

A phrase is **steady** if there are three places where it appears such that no two of these three copies share a letter. The copies may touch.

**Count the different steady phrases.** Two phrases are different if their letters are different; where they appear does not matter.

Write the function `countPhrases(s)` (in Python and C: `count_phrases`) that returns this count.

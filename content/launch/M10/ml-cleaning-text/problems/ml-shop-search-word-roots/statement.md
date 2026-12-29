Stem words with suffix rules, so that `kapde` and `kapda` can meet, then measure over-stemming and under-stemming.

**Root of a word.** Repeat with the current word:

1. If the word is in `table`, the answer is `table[word]`; stop.
2. A rule `(suffix, new)` **fits** if the word ends with `suffix` with at least `m` letters before it.
3. If none fits, the word is the answer.
4. Else take the fitting rule with the longest suffix, replace it with `new`, and go to step 1.

`new` is always shorter than its suffix (may be empty).

**Errors.** Every word has a group number (same meaning). Over all pairs of places:

- `over`: pairs from **different** groups with the **same** root
- `under`: pairs from the **same** group with **different** roots

$$\text{over share} = \frac{\text{over}}{\text{pairs from different groups}} \qquad \text{under share} = \frac{\text{under}}{\text{pairs from the same group}}$$

A share is `0` when there is no pair below the line.

**Write `root_quality(words, groups, table, rules, m)`.** `words` are different words, `groups` a 1-D integer array, `table` a dictionary, `rules` a list of string pairs. Return `(roots, over, over_share, under, under_share)`, `roots` in the order of `words`.

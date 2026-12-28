A customer searches for `kapde`, but the shop's list says `kapda`. The search should cut both to one **root**. Cut too little and they do not meet; cut too much and strangers meet. We build the cutter and then measure both faults.

**The root of a word.** Repeat these steps with the current word:

1. If the word is in `table`, the answer is `table[word]`. Stop; the answer is not looked up again.
2. Look at the rules `(suffix, new)`. A rule **fits** if the word ends with `suffix` and at least `m` letters stand before that suffix.
3. If no rule fits, the word itself is the answer. Stop.
4. Of the rules that fit, take the one with the longest suffix. Put `new` in place of the suffix and go back to step 1.

`new` is always shorter than its suffix and may be empty, so the steps come to an end.

**The two faults.** Every word also has a group number, given by a person: words of one group mean the same thing. Look at all pairs of two different places in the list.

- `over`: the pairs from **different** groups that got the **same** root
- `under`: the pairs from the **same** group that got **different** roots

$$\text{over share} = \frac{\text{over}}{\text{pairs from different groups}} \qquad \text{under share} = \frac{\text{under}}{\text{pairs from the same group}}$$

A share is `0` when there is no such pair below the line.

**Write `root_quality(words, groups, table, rules, m)`.** `words` is a list of different words, `groups` a 1-D integer array, `table` a dictionary and `rules` a list of pairs of strings. Return `(roots, over, over_share, under, under_share)`, with `roots` in the order of `words`.

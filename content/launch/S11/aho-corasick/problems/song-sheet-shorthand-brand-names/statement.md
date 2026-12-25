A choir writes its long songs in shorthand. The sheet has `s` numbered parts. A part is either one lowercase letter, or two **earlier** parts sung one after the other (the two may be the same part). The song is the last part, number `s`.

The radio station will charge a fee for brand names. It has a list of `m` words. **Count how many times the words of the list occur in the song, all added together.** Occurrences may overlap, they may cross the place where two parts meet, and a word written twice in the list is counted twice. The song can be far too long to write out, so print the count modulo `1000000007`.

Write the function `countInSong(a, b, words)` (in Python and C: `count_in_song`). For part `i`: if `a[i]` is 0, the part is the letter with number `b[i]` (0 for `a`); otherwise it is part `a[i]` followed by part `b[i]`.

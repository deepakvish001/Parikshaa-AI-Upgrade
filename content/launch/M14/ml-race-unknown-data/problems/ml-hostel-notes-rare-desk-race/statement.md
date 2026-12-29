Route each new complaint note to one of `k` desks, numbered `0` to `k - 1`, and do well on the rare desks too.

**Write `route_notes(notes, desk, k, fresh)`.** `notes` and `fresh` are lists of notes, a note is a list of words, `desk` is an array with the desk of each old note. Return one desk per fresh note.

About the data: words are code words (the same word always gets the same code). One desk gets most notes, quiet desks only a handful. Most words in a note are everyday words seen at every desk, and now and then a note uses another desk's word. Sending everything to the busiest desk, or copying the old note with the most shared words, both failed the quiet desks.

Every desk counts the same. For desk $c$: $h_c$ notes sent there rightly, $s_c$ all sent there, $r_c$ all that belong there:

$$F_c = \frac{2 h_c}{s_c + r_c} \qquad \text{score of a case} = \frac{1}{k} \sum_{c=0}^{k-1} F_c$$

Each desk has at least 3 fresh notes. The file score is the mean over cases.

**The bar: a file score of at least `0.7`.** Any method is allowed; your output need not match. Every case has its own words and busy desk.

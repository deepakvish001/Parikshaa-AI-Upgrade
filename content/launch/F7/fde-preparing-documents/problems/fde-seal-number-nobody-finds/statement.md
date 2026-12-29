Put right the part codes that a scanning program misread, using the list of real codes.

A pump maker's old paper manuals were scanned, and the seal `TR-2051` became `TR-2O51`, with the letter O. Mechanics search for the number on the seal and find nothing.

These signs look alike, group by group: `0 O Q` · `1 I l` · `5 S` · `8 B` · `2 Z`.

**Write `read_codes(text, codes)`.** `text` is one scanned line: words with one space between them. `codes` is the list of part codes. Look at every word without the signs `.,;:()` at its two ends. If it is in the list, leave it. Otherwise look for codes of the same length where, at each place, the two signs are equal or look alike:

- **Exactly one**: write this code in its place. The signs at the ends stay.
- **Two or more**: do not guess. Leave the word and ask a person.
- **None**: leave the word.

**Return a dict** with

- `text`: the line with the codes put right;
- `ask`: a list of `[word, codes]` for the words where two or more codes fit: the word without the signs at its ends, and the codes sorted. Each such word is there once, in the order of its first place in the line.

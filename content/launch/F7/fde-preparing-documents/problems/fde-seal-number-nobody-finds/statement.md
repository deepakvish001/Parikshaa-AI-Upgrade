The oldest service manuals of a pump maker exist only on paper. They were scanned, and a program read the text. It mixes up signs that look alike: the seal `TR-2051` became `TR-2O51`, with the letter O. Mechanics search for the number that is stamped on the seal and find nothing. The company has a clean list of all its part codes.

These signs look alike, group by group: `0 O Q` · `1 I l` · `5 S` · `8 B` · `2 Z`.

**Write `read_codes(text, codes)`.** `text` is one line from a scan: words with one space between them. `codes` is the list of part codes. Look at every word without the signs `.,;:()` at its two ends:

- If it is a code from the list, it is right. Leave it.
- Otherwise look for codes that it can have been: codes of the same length where, at each place, the two signs are equal or look alike.
  - **Exactly one** such code: write this code in its place. The signs at the ends stay.
  - **Two or more**: do not guess. Leave the word, and a person will look at the paper.
  - **None**: leave it. It is an ordinary word, or a code we do not know.

Return a dict with `text`, the line with the codes put right, and `ask`, a list of `[word, codes]` for the words where two or more codes fit: the word without the signs at its ends, and the codes in sorted order. Each such word is in `ask` once, in the order of its first place in the line.

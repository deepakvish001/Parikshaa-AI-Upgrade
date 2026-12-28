A recipe book is typed into one long line. To find the hard recipes, we want to know how many words each sentence has. The trouble is the dot: in `Rs. 90.50` it stands twice and ends nothing.

The **end marks** are `.`, `?`, `!` and the danda (code point `U+0964`). Take each longest run of end marks standing side by side:

1. A run of two or more marks always ends a sentence.
2. A single `?`, `!` or danda always ends a sentence.
3. A single `.` with a digit right before it **and** a digit right after it ends nothing.
4. For any other single `.`, take the longest stretch of letters right before it. If that whole stretch, in small letters, is in `short_forms`, the dot ends nothing. Otherwise it ends the sentence.

What is left after the last end is a sentence too.

**Words of a sentence:** read `,` `;` `:` `(` `)` as spaces and split at spaces. A piece is a word if it holds at least one letter or digit. So `90.50` and `Rs.` are one word each, and `-` alone is not a word. A sentence without words is left out.

**Write `sentence_lengths(text, short_forms)`.** `text` is a string and `short_forms` a list of words in small letters. Return the number of words of each sentence, in order, as a list or a 1-D integer array. It is empty if there is no sentence.

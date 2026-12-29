Count the words of each sentence in a long line, without breaking at dots such as in `Rs. 90.50`.

The **end marks** are `.`, `?`, `!` and the danda (`U+0964`). For each longest run of adjacent end marks:

1. Two or more marks always end a sentence.
2. A single `?`, `!` or danda always ends it.
3. A single `.` with a digit right before **and** after ends nothing.
4. For any other single `.`, take the longest stretch of letters right before it. If that stretch in small letters is in `short_forms`, the dot ends nothing; else it ends the sentence.

What is left after the last end is a sentence too.

**Words:** read `,` `;` `:` `(` `)` as spaces and split at spaces. A piece is a word if it holds a letter or digit. So `90.50` and `Rs.` are one word each and `-` alone is none. A sentence without words is left out.

**Write `sentence_lengths(text, short_forms)`.** `short_forms` is a list of words in small letters. Return the word count of each sentence in order, as a list or 1-D integer array (empty if none).

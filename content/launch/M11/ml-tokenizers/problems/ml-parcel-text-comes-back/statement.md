A letter sorting office stores every parcel label as a list of whole numbers, called **ids**, and later turns the ids back into text. The text must come back **exactly** the same, letter for letter.

The starter holds the office's program, and it is broken. Short English labels with single blanks come back well. But labels typed with several blanks come back shorter, and names in Hindi come back as strange signs.

These are the rules the program should follow. `words` is a list of `v` different strings.

- The text is cut into **chunks**. Each blank is a chunk of its own; a blank is only a space (code 32), a tab (code 9) or a new line (code 10). Every longest run of other letters between blanks is one chunk.
- A chunk that is equal to `words[k]` becomes the one id `k`. The match must be of the whole chunk.
- Any other chunk is written as its UTF-8 bytes, in order. UTF-8 is the usual way to store text: each letter takes 1 to 4 bytes, and a byte is a number from 0 to 255. Byte `b` becomes the id `v + b`.

**Repair `to_ids(text, words)` and `to_text(ids, words)`.** The first takes a string and returns the list of ids. The second takes only the ids and the list, and returns the string. An empty text gives no ids.

The program around your functions builds the strings from code points (the number of each letter in Unicode), calls both functions and prints the results.

Once a month a customs broker gets one invoice of ninety pages with thousands of entries. The model cannot read it in one go. The first version cut it into parts of equal length. Entries at the cuts came out twice, in halves. Then somebody removed everything that looked alike, and forty boxes of the same lamp became one.

**Write `read_long(model, lines, size)`.** `lines` is the text of the whole document. `model.read(start, count)` is one call: the model reads `count` lines beginning with line `start` (counted from 0; it may go past the end). It returns the entries it saw in this part, from top to bottom, each as `{"first", "last", "goods", "pieces"}`. **`first` and `last` are line numbers within the part.** An entry takes one line or more, and the lines between and inside entries can hold other things, such as page numbers.

The model knows nothing outside its part. An entry that is **cut off at the end** of the part comes back shortened, and nothing in the answer tells you so. If a part begins in the middle of an entry, the model makes a false entry of the rest.

So read like this:

1. The first part starts at line 0 and has `size` lines.
2. If a part reaches the end of the document (`start + count` is at least the number of lines), all its entries are whole. You are finished.
3. Otherwise the **last** entry of the part may be cut off. Keep the others, leave the last one out, and start the next part at its first line.
4. But if this last entry begins at the very first line of the part, the part is too short for it. Read again from the same start with **twice** as many lines as this time.
5. If the part has no entry at all, the next part starts right behind it.

Every part has `size` lines again, except in step 4. Return the list of all entries from top to bottom, each once, with `first` and `last` as line numbers in the **whole document**.

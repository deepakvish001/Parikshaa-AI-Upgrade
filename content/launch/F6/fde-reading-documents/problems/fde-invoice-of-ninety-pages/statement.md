Read all entries of a document that is too long for one model call: in parts, but every entry whole and only once.

A customs broker's invoice has ninety pages. Cut into equal parts, it gave halves of entries at the cuts. Two entries that look alike are still two entries.

**Write `read_long(model, lines, size)`.** `lines` is the text of the whole document.

`model.read(start, count)` is one call. The model reads `count` lines from line `start`, counted from 0; it may go past the end. It returns the entries of this part from top to bottom, each as `{"first", "last", "goods", "pieces"}`. **`first` and `last` are line numbers within the part.**

- An entry takes one line or more. Other lines, such as page numbers, can stand between and inside entries.
- An entry **cut off at the end** of the part comes back shortened, and nothing tells you so.
- If a part begins inside an entry, the model makes a false entry of the rest.

So read like this:

1. The first part starts at line 0 and has `size` lines.
2. If a part reaches the end of the document (`start + count` is at least the number of lines), all its entries are whole. You are finished.
3. Otherwise keep all entries but the **last**, and start the next part at the first line of the last one.
4. But if this last entry begins at the very first line of the part, read again from the same start with **twice** as many lines as this time.
5. If the part has no entry at all, the next part starts right behind it.

Every part has `size` lines again, except in step 4.

**Return** the list of all entries from top to bottom, each once, with `first` and `last` as line numbers in the **whole document**.

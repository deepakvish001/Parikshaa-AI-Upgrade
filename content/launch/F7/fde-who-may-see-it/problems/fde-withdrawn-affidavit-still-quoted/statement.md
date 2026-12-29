**Write `remove_file(index, file_id)`: change `index` in place so that nothing of this file is left.**

A law firm deleted a client's affidavit from the shelf. Two days later the helper still quoted it, and the search box still offered a word that stood only there.

`index` has two dicts:

- `index["parts"]`: from a part's ID to `{"files": [...], "words": [...]}`. Files are cut into parts. A page that hangs in several files is kept **once**: `files` names all of them, and `words` are its different words.
- `index["words"]`: from a word to the list of the IDs of all parts that hold it.

Do this:

1. Take the file off `files` in each part that has it. A part that another file still holds **stays**, with all its words.
2. A part that no file holds any more goes: out of `index["parts"]`, and out of the list of each of its words.
3. A word whose list is now empty goes out of `index["words"]`.

**Return the number of parts that went in step 2.** If the index does not know the file (a deletion can be reported twice), change nothing and return 0.

The program around your function builds the index, calls you for each deletion, and searches in between.

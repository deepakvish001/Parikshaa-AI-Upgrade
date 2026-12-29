A client took back his affidavit, and Farida, the records clerk, deleted the file. Two days later the firm's helper quoted a line of it to a junior, and the search box still offered a word that stood only in that affidavit. The file was gone from the shelf, but not from the index.

**Write `remove_file(index, file_id)`.** Change `index` in place so that nothing of this file is left, and return how many parts went.

`index` has two dicts:

- `index["parts"]`: from a part's ID to `{"files": [...], "words": [...]}`. Files are cut into parts. The same page often hangs in several files (a rent deed, an ID proof), so it is kept **once**, and `files` names all the files that hold it. `words` are its different words.
- `index["words"]`: from a word to the list of the IDs of all parts that hold it.

Do this:

1. Take the file off `files` in each part that has it. A part that some other file still holds **stays**, with all its words.
2. A part that no file holds any more goes: out of `index["parts"]`, and out of the list of each of its words.
3. A word whose list is now empty goes out of `index["words"]`, because the search box offers every word it finds there.

Return the number of parts that went in step 2. If the index does not know the file (the news of a deletion can come twice), change nothing and return 0.

The program around your function builds the index, calls you for each deletion, and searches in between.

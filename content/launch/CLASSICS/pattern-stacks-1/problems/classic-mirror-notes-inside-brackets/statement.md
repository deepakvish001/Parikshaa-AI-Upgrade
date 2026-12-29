Decode a note in which bracketed parts are written backwards. Brackets can sit inside other brackets.

Take a pair of brackets that has no other pair inside it, **turn the text between them back to front**, and remove the two brackets. Repeat until no brackets are left. So the innermost pairs are done first, and text inside two pairs is turned twice.

**Print the note as it reads in the end.**

Write the function `readNote(s)` (in Python and C: `read_note`) that returns the decoded note.

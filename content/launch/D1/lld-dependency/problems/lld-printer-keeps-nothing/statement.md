**Write the class `Printer`**, which uses a document while it prints it, and keeps nothing of it afterwards.

The interface `Document` is given. It has two methods: `title()` returns its title, and `lineCount()` returns how many lines it has now.

- `Printer(linesPerSheet)`: a printer that puts this many lines on one sheet. It has used no sheet yet.
- `printDocument(document)` prints the document as it is now and returns how many sheets that takes. The last sheet may be partly filled. A document with `0` lines takes `0` sheets, and it still counts as printed.
- `sheetsUsed()` returns the sheets of all the prints of this printer together. Printing the same document twice counts twice.
- `lastTitle()` returns the title that the last printed document had **when it was printed**, or `-` when nothing has been printed.

The document belongs to the program around your class. After a print the program may write more lines into it, empty it or give it a new title. What the printer has already done does not change by that. The printer never changes a document.

There are two printers at work, and each counts only its own sheets.

In Python the methods are `print_document`, `sheets_used`, `last_title` and `line_count`.

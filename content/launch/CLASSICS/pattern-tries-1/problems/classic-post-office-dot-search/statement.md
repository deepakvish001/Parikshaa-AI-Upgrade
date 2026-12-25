A post office keeps a register of names of people who get mail. New names are added through the day. Letters often arrive with some letters of the name smudged by rain.

A **pattern** is made of lowercase letters and dots. Each dot stands for **exactly one** letter, which can be any letter. A name **matches** a pattern if both have the same length and every position of the pattern is a dot or the same letter as in the name.

**Build the class `NameBook` that adds names and tells whether any name added so far matches a pattern.**

It has two methods. `add(word)` adds a name. `has(pattern)` returns true or false. In C, write `struct NameBook` and the functions `book_new()`, `book_add(book, word)` and `book_has(book, pattern)`.

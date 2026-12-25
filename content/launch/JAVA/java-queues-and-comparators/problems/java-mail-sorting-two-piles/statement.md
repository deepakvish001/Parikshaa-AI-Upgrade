The sorting room of a post office has two tables, `1` and `2`. On each table the letters lie in one pile. A new letter is put **on top**, and only the top letter can be taken.

**Write the class `MailPile`** for one pile, with these methods:

- `void push(String name)` puts a letter on top.
- `String pop()` removes the top letter and returns its name, or `"-"` if the pile is empty.
- `String top()` returns the name of the top letter without removing it, or `"-"`.
- `String moveTo(MailPile other)` takes the top letter of this pile, puts it on top of `other` and returns its name. If this pile is empty it returns `"-"` and changes nothing.
- `String listing()` returns all names from **top to bottom** with one space between them, or `"-"`.
- `int size()` returns the number of letters.

The program around the class is written for you. It makes two piles and calls your methods.

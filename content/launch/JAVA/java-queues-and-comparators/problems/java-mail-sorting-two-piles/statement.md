Write the class `MailPile`, one pile of letters where only the **top** can be added or taken.

- `void push(String name)`: put a letter on top.
- `String pop()`: remove the top letter and return its name, or `"-"` if empty.
- `String top()`: the top name without removing it, or `"-"`.
- `String moveTo(MailPile other)`: take this pile's top letter, put it on `other` and return its name. If this pile is empty return `"-"` and change nothing.
- `String listing()`: all names from **top to bottom** with one space between them, or `"-"`.
- `int size()`: number of letters.

The program makes two piles, for tables `1` and `2`.

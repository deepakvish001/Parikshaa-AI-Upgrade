**Write the document parts `Section`, `Paragraph` and `Picture`, and the visitors `Outline` and `WordCount`.** The tree does the walking, the visitors only listen.

Two base classes are given. `Node` has `accept(visitor)`. `DocVisitor` has four methods that do nothing until a visitor writes its own: `enterSection(section)`, which returns true or false, `leaveSection(section)`, `visitParagraph(paragraph)` and `visitPicture(picture)`.

- `Paragraph(words)`, a number of words, and `Picture(name)`: `accept` calls their one method.
- `Section(title)`: `add(node)` puts any `Node` at its end. `accept(visitor)` does three things:
  1. It calls `enterSection` with itself.
  2. **Only if the answer is true**, it sends the visitor into every part, in the order of adding.
  3. It calls `leaveSection` with itself, **always**, also after false.
- `Outline(depth)`: `lines()` returns `number:title` for each section, in the order entered. The section where a visit starts has level 1. Sections below level `depth` are not listed. The first section on level 1 is `1`, the sections in it are `1.1`, `1.2`, those in `1.2` are `1.2.1`, and so on.
- `WordCount()`: `counts()` returns `title=words` for each section, in the order entered. A section counts the words of all paragraphs in it, also those in its inner sections. Titles and pictures count nothing. Two sections may have the same title.

A visitor may visit several documents, one after the other, and goes on: the second one is number `2` in the outline. Every visit starts at a section. `lines()` and `counts()` return a new list, and are called only when a visit is over.

The program has a visitor of its own, `Trace`, which writes down every call and stays out of some sections.

`title`, `words` and `name` are methods in Java and C++, fields in Python and JavaScript. In Python the methods are `enter_section`, `leave_section`, `visit_paragraph` and `visit_picture`.

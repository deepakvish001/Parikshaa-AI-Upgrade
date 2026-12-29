**Write the class `Document`**, whose sections and paragraphs always carry the right number, also after a move.

A document holds sections. A section holds paragraphs and, after them, sections of its own. How you build the parts inside is up to you.

**Numbers.** The top sections are `1`, `2`, `3`, … The sections inside `2` are `2.1`, `2.2`, … Paragraphs are counted apart from sections: the ones directly in `2.1` are `2.1p1`, `2.1p2`, …

No two parts of a document have the same name. `under` is the name of a section, or `-` for the top of the document. A refused call returns false and changes nothing.

- `addSection(name, under)`: a new section, last among the sections there. False when the name is in use or there is no section `under`.
- `addParagraph(name, under)`: the same for a paragraph, last among the paragraphs there. False also when `under` is `-`.
- `move(name, under, place)`: takes the part out, with everything in it, and puts it in so that it is number `place` (from 1) among the parts of its sort there. False when the name or the section `under` is unknown, when a paragraph should go to `-`, when `under` is the moved section or lies inside it, or when `place` is not in `1` to `n + 1`. Here `n` counts the others of its sort there, **without the moved part**.
- `remove(name)`: takes the part out with everything in it. All those names are free again. False when unknown.
- `numberOf(name)`: the number as text, or an empty text when the name is unknown.
- `outline()`: a list of `number:name` for all parts: each section, then its paragraphs, then its sections in the same way.

In Python the methods are `add_section`, `add_paragraph` and `number_of`.

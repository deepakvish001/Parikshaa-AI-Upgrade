Cut a service manual into parts of at most `size` words that follow its sections.

A pump maker's manuals were cut every 300 words, so the chat stops half way through "Changing the seal". Headings alone do not help: chapters have one page or forty.

**Write `cut_manual(lines, size)`.** `lines` is the manual from top to bottom, each line `[level, text]`: level 1, 2, 3 … is a **heading** (1 is the biggest), level 0 is a **paragraph**. The first line is a heading.

- A heading's **section** is the heading and everything after it, until the next heading of the same level or a bigger one (a smaller number).
- A section's **words** are those of all its paragraphs, also under smaller headings. Headings do not count.

From top to bottom:

1. A section with no words gives no part.
2. A section with at most `size` words is **one part**.
3. A bigger section is opened. First come its **own** paragraphs, those before its first smaller heading: each part takes as many whole paragraphs as fit into `size` words. Then these rules hold for each section directly inside it.
4. A paragraph with more than `size` words gets its own parts of `size` words, the last one with the rest. The next paragraph begins a new part.

**Return the list of parts**, each a dict: `head`, the heading of the section it was cut from, and `lines`, its texts in order. Under rule 2, `lines` holds the paragraphs and smaller headings, but not `head`.

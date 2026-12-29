A pump maker's manuals were cut every 300 words, wherever that was. So "Changing the seal" begins at the end of one part, together with the paint of the housing, and ends in the next. The chat's answers stop half way. But some chapters are a page long and some have forty pages, so cutting only at the headings will not do either.

**Write `cut_manual(lines, size)`.** `lines` is the manual from top to bottom, each line `[level, text]`: level 1, 2, 3 … is a **heading** (1 is the biggest), level 0 is a **paragraph**. The first line is a heading.

- The **section** of a heading is the heading and everything after it, until the next heading of the same level or a bigger one (a smaller level number), or the end.
- The **words** of a section are the words of its paragraphs, also of those under its smaller headings. Headings do not count.

Cut each section by these rules, from the top of the manual to its end:

1. A section with no words gives no part.
2. A section with at most `size` words is **one part**, with its smaller headings and their paragraphs.
3. A bigger section is opened. First come its **own** paragraphs, those before its first smaller heading: put them into parts one after the other, as many whole paragraphs as fit into `size` words. Then comes each section directly inside it, one after the other, and these rules hold for it again.
4. A paragraph with more than `size` words cannot fit. It gets parts of its own, of `size` words each, the last one with the rest. The next paragraph begins a new part.

Return the list of parts. A part is a dict: `head`, the heading of the section it was cut from, and `lines`, the texts in it, in order. Under rule 2, `lines` holds paragraphs and smaller headings, but not `head` itself.

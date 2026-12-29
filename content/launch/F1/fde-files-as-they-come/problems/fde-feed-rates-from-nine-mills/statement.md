Find the character that separates the cells of a text file, and cut its lines into cells.

A dairy cooperative gets rate lists from nine feed mills. Each mill uses its own separator, and nobody says which:

```
Item;Pack;Rate
Calf feed, soft;50 kg;1,250
Cotton cake;40 kg;1,900
```

**Write `read_rates(text)`.**

- The separator is one of these, in this order: comma `,`, semicolon `;`, tab `\t`, bar `|`. It is never inside a cell.
- Skip blank lines, also those with only spaces.
- A separator **fits** if it cuts every line that is left into the same number of cells, 2 or more.
- If more than one fits, take the one that gives **the most cells**; if that is equal too, the one that comes first above.
- Cut the spaces at both ends of every cell. A cell may be empty.

**Return `(separator, rows)`:** the character, and the lines as lists of cells. If none fits, or no line is left, return `(None, [])`.

The dairy cooperative buys cattle feed from nine mills. Every Monday each mill mails its rate list as a text file, and every mill's program puts another character between the cells. Nobody writes which one. One list looks like this:

```
Item;Pack;Rate
Calf feed, soft;50 kg;1,250
Cotton cake;40 kg;1,900
```

**Write `read_rates(text)`.** Return two things, `(separator, rows)`: the character that separates the cells, and the lines cut into cells at it.

- Four separators are possible: the comma `,`, the semicolon `;`, the tab `\t` and the bar `|`.
- Skip blank lines, also those with only spaces.
- A separator **fits** if it cuts every line that is left into the same number of cells, and that number is 2 or more.
- If more than one fits, take the one that gives **the most cells**. If that is equal too, take the one that comes first in the list above.
- If none fits, or no line is left, return `(None, [])`. Then a person looks at the file.
- Cut the spaces at both ends of every cell. A cell may be empty. These programs write no quotes, so a separator is never inside a cell.

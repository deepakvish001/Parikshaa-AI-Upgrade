A shop in Ludhiana sells 12,000 tractor parts. At the counter Harpreet types into one search box while a farmer waits: `oil fil fits:575 max:500 -used`. The old search looked for that whole text and found nothing. She has told you what she means by such a line.

**Write `search(parts, query, limit)`.** Each part is a dict: `code`, `name`, `note`, `fits` (the list of tractor models) and `price` in **paise**.

A *word* is a run of letters and digits; everything else separates words. Capital and small letters are the same everywhere. The query is split at spaces into pieces, and each piece is one of these:

- `fits:575`: the part must fit this model. The model must be the same as one in `fits`, whole.
- `max:500`: the price must be **at most** so many **rupees**.
- `-used`: a part with **any** of the piece's words in its name or note is out. The word must be the same, whole.
- Anything else: all words of the piece are search words, so `oil-fil` gives two.

Several filters must all hold. **Every search word must be found**: some word of the name or the note must *begin* with it, because Harpreet stops typing early. For each search word a part gets the best that fits:

- **3** points: a word of the name is the same;
- **2** points: a word of the name begins with it;
- **1** point: only a word of the note begins with it or is the same.

Sort by points, most first; then the cheaper part; then `code` in alphabetical order. Return a dict with `found`, how many parts match, and `codes`, the list of the codes of the first `limit` of them.

A small archive in the hills exports 300,000 palm leaf records to a file on its own computer. The power goes off there several times a night. After each cut the computer starts your export again. One morning the file had records twice, another morning some were missing.

**Write `run_export(client, disk)`.** One run reads pages and writes them to the file until the export is finished, and then returns nothing. A power cut can end a run **in the middle of any call** below. Your variables are gone then; only the disk stays.

- `client.page(cursor)` returns `{"rows": [...], "next": ...}`. The first page has the cursor `None`; after the last page `next` is `None`.
- `disk.append(rows)` writes rows to the end of the file. When the power goes in the middle, only the **first part** of the rows is in the file.
- `disk.keep(n)` cuts the file down to its first `n` rows.
- `disk.save(note)` keeps one dict of yours, made of texts, numbers, `True`, `False` and `None`, in place of the one before. It is saved completely or not at all.
- `disk.load()` returns the last saved dict, or `None` if there is none.

At the end the file must hold every row **once**, in the order of the pages. And pages are slow, so do not begin again from the first page: a cut may cost you at most one page asked for a second time.

In the morning a timer starts your export once more, although it is finished. That run must not ask for any page and must leave the file as it is.

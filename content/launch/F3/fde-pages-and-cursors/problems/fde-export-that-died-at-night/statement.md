Export pages of records to a file so that a power cut at any moment loses nothing and doubles nothing.

A small archive exports 300,000 palm leaf records. The power goes off several times a night, and after each cut the computer starts your export again. So far some records came twice and some were missing.

**Write `run_export(client, disk)`.** One run reads pages and writes them to the file until the export is finished, and then **returns nothing**. A power cut can end a run **in the middle of any call** below. Your variables are gone then; only the disk stays.

- `client.page(cursor)` returns `{"rows": [...], "next": ...}`. The first page has the cursor `None`; after the last page `next` is `None`.
- `disk.append(rows)` writes rows to the end of the file. When the power goes in the middle, only the **first part** of the rows is in the file.
- `disk.keep(n)` cuts the file down to its first `n` rows.
- `disk.save(note)` keeps one dict of yours, made of texts, numbers, `True`, `False` and `None`, in place of the one before. It is saved completely or not at all.
- `disk.load()` returns the last saved dict, or `None` if there is none.

The rules:

1. At the end the file holds **every row once, in the order of the pages**.
2. Pages are slow: a cut may cost you at most one page asked for a second time.
3. In the morning a timer starts the finished export once more. That run must not ask for any page and must leave the file as it is.

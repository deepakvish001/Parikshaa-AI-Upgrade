Every Monday the helper writes a note on a big land case for Leela, a partner. This week she asks: "What has changed since my last note, and does the note still hold?" The first try listed all 212 lines of the week's log. Most of them cancelled each other out, and some named files that Leela may not even know of.

**Write `news(person, then, log, sources)`.** Compare the moment of the last note with now, **through this person's eyes**.

`then` is the state at the last note: `{"groups": {...}, "files": {...}}`. `groups` maps a group's name to the names of its people. `files` maps an ID to `{"readers": [...], "parts": {...}}`; `parts` maps `"1"` to `"9"` to texts. The person may open a file when `readers` holds their name or a group that they are in.

`log` holds what happened since, in order. `do` is one of:

- `add`: `file` is put in with `readers` and `parts`; if it is there already, it is replaced.
- `delete`: `file` goes.
- `edit`: `part` of `file` gets the text `text`; a part that was not there is new. `cut`: `part` goes.
- `share`, `unshare`: `with` (a person or a group) is put into the `readers` of `file`, or taken out.
- `join`, `leave`: `who` comes into `group`, or goes out of it. A group that is not there is a new one.

A line about a file that is not there at that moment, or that changes nothing (a second `share`), does nothing.

Return a dict:

- `new`: files that the person may open **now** and could not open then.
- `gone`: files that they could open then and may not open now. **Do not say why**: a deleted file and a closed one look the same.
- `changed`: from each file that they could open then **and** may open now to the parts whose text now differs, or that came or went. Leave out files without such a part.
- `sources`: `sources` are the places `[file, part]` that the last note quotes; the person could open them all. For each, in the same order, give the place where the quoted text stands now: the same place, if the text there is unchanged; otherwise the smallest part of the **same file** with exactly this text; otherwise `None`, also when the file is in `gone`.
- `note`: `"holds"` if no source is `None`, else `"write again"`.

`new`, `gone` and the lists of parts are sorted.

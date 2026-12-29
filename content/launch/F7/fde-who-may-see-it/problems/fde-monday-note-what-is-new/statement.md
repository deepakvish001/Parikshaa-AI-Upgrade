**Write `news(person, then, log, sources)`: tell one person what has changed in the files since their last note.**

A law firm's helper listed every line of the week's log for a partner. Most lines cancelled each other out, and some named files she may not know of. Compare only the moment of the last note with now, **through this person's eyes**.

`then` is the state at the last note: `{"groups": {...}, "files": {...}}`. `groups` maps a group's name to its people. `files` maps an ID to `{"readers": [...], "parts": {...}}`; `parts` maps `"1"` to `"9"` to texts. The person may open a file when `readers` holds their name or a group that they are in.

`log` holds what happened since, in order. `do` is one of:

- `add`: `file` is put in with `readers` and `parts`, or replaced if it is there.
- `delete`: `file` goes.
- `edit`: `part` of `file` gets the text `text`; the part may be new. `cut`: `part` goes.
- `share`, `unshare`: `with` (a person or a group) is put into the `readers` of `file`, or taken out.
- `join`, `leave`: `who` comes into `group`, which may be new, or goes out of it.

A line about a file that is not there at that moment, or that changes nothing (a second `share`), does nothing.

**Return a dict:**

- `new`: files that the person may open **now** and could not open then.
- `gone`: files that they could open then and may not now, closed or deleted. **Do not say why.**
- `changed`: for each file that they could open then **and** may open now, the parts whose text now differs, or that came or went. Leave out files without such a part.
- `sources`: the given `sources` are places `[file, part]` that the note quotes; the person could open them all. For each, in order, give the place of the quoted text now: the same place if its text is unchanged; else the smallest part of the **same file** with exactly this text; else `None`, also when the file is in `gone`.
- `note`: `"holds"` if no source is `None`, else `"write again"`.

`new`, `gone` and the lists of parts are sorted.

**Remove every bracket that has no partner, and report how many you removed and the text that is left.** This is the fewest removals that make the brackets balance. Letters are never removed and the order never changes.

The text has small letters and `(` and `)`. Read from left to right. Each `)` takes as partner the **nearest** `(` before it that has no partner yet. If there is none, the `)` stays alone. At the end, some `(` may also be alone.

Write the function `cleanNote(s)` (in Python and C: `clean_note`).

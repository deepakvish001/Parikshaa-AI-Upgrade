Join manual parts that say the same into one part, and keep the names of all their pumps.

A pump maker's chat gets five paragraphs that say the same, one from each pump's manual, and never reads the sixth, about frost. But "Tighten to 12 Nm" and "Tighten to 21 Nm" must not be joined.

**Write `merge_alike(parts, share)`.** Each part is a dict with `id`, `model` and `text`. `share` is a percentage.

- A part's **words**: cut `text` at white space, take `.,;:()` off both ends of each word, make it lower case, drop it if empty. A word equal to the part's own `model` in lower case becomes `*`.
- A part's **runs**: the set of all its three words in a row. A part with fewer than three words has one run: all its words.

Two parts **say the same** if

- their words with a digit (`0` to `9`) are the same ones in the same order, **and**
- the runs in both sets are at least `share` percent of all different runs of the two together.

Take the parts in order. Compare each with the parts **kept so far**, the first kept one first. It joins the first one that says the same; if there is none, it is kept.

**Return a list with a dict for each kept part, in order:** `id`; `also`, the IDs that joined it, in order; and `models`, its own model, then those of the joined parts, each once, in the order in which they came.

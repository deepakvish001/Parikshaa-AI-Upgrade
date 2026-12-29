Somebody asks a pump maker's chat how to store a pump in winter. The search gives the model five paragraphs, and all five say the same, one from the manual of each pump, with a word changed here and there. The one paragraph about frost is number six and is never read.

So parts that say the same become one before they are indexed. But two things must not happen. "Tighten to 12 Nm" and "Tighten to 21 Nm" are nearly the same words, and mixing them up breaks a pump. And the part that stays must still be found for all the pumps it was written for.

**Write `merge_alike(parts, share)`.** Each part is a dict with `id`, `model` and `text`. `share` is a percentage.

The **words** of a part: cut `text` at white space, take the signs `.,;:()` off both ends of each word, make it lower case, and drop it if nothing is left. A word that is equal to the part's own `model` in lower case becomes `*`.

The **runs** of a part are the set of all its three words in a row. A part with fewer than three words has one run: all its words.

Two parts **say the same** if both are true:

- their words that contain a digit (`0` to `9`) are the same ones in the same order;
- the runs that are in both sets are at least `share` percent of all different runs of the two together.

Go through the parts in order. Compare each one with the parts **kept so far**, the first kept one first. If it says the same as one of them, it joins that one and is not kept itself. Otherwise it is kept.

Return a list with a dict for each kept part, in order: `id`; `also`, the IDs that joined it, in order; and `models`, its own model and then those of the joined parts, each model once, in the order in which they came.

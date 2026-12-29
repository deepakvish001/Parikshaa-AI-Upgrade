Mechanics can pin a note to a part of a service manual: "use the long spanner here". Each note is stored with the ID of its part. The IDs were 1, 2, 3 … from top to bottom. Then the pump maker sent a new edition with one more page at the front, and every note was pinned to the wrong part.

**Write `part_ids(parts)`.** It gets the parts of **one** edition, from top to bottom, and returns a list with one ID for each part, in the same order. It never sees another edition. Each part is a dict with `model`, `path` (the list of headings above it), `page` and `text`.

Two parts have **the same content** if their `model`, their `path` and their `text` are equal. In a `text`, any run of white space counts as one space, and white space at its ends does not count. The `page` is not content.

You choose how an ID looks. The program calls your function for the old and for the new edition and checks:

1. An ID is a text of 1 to 40 characters. This is the limit of the search index.
2. In one edition no two parts have the same ID, not even two parts with the same content.
3. A part of the new edition has the ID of an old part **only if** they have the same content.
4. If a content is there several times in an edition, its first copy has the same ID in both editions, its second copy too, and so on.

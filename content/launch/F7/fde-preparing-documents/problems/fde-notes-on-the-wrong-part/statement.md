Give each part of a manual an ID that stays the same in the next edition if its content does.

Mechanics pin notes to parts of a service manual by ID. The IDs were 1, 2, 3 … from the top. A new edition had one more page at the front, and every note moved to the wrong part.

**Write `part_ids(parts)`.** It gets the parts of **one** edition, from top to bottom, and never sees another. Each part is a dict with `model`, `path` (the list of headings above it), `page` and `text`.

Two parts have **the same content** if their `model`, `path` and `text` are equal. In `text`, a run of white space counts as one space, and white space at the ends does not count. The `page` is not content.

**Return a list with one ID for each part, in the same order.** You choose how an ID looks. The program compares the old and the new edition:

1. An ID is a text of 1 to 40 characters.
2. In one edition all IDs are different, also for parts with the same content.
3. A new part has the ID of an old part **only if** they have the same content.
4. If a content is there several times, its first copy has the same ID in both editions, its second copy too, and so on.

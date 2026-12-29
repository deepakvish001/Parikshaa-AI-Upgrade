**Write `find_same(records, same, cap)`**: find the pairs of records that are one person, without comparing every record with every other.

Opticians and an eye-camp charity put their patients in one list of 60,000 records. Comparing all pairs did not end in three days.

A record is a dict with `id`, `name` (cleaned, small letters, never empty), `phone` (text with at least four digits, or `None`) and `born` (a year, or `None`). `same(a, b)` is the slow comparison: `True` or `False`. Its calls are counted.

Put the records into **blocks**:

- phone block: the same **last four digits** of the phone. No phone, no phone block.
- name block: the same **first three letters** of the name (the whole name if shorter) **and** the same `born`. No year, no name block.

Skip a block with **more than `cap`** records: it comes from a value that everybody has, like the camp's own phone. Its records can still meet in another block.

Compare two records if they stand together in at least one block that is not skipped. Call `same` for each such pair **exactly once**, even if they share two blocks, and for no other pair. The order of the two does not matter.

**Return the list of all pairs `[id, id]`** for which `same` said `True`, in any order.

The opticians' chain and the eye-camp charity put their patients in one list. The careful comparison of two records is slow, and somebody compares every record with every other. With 60,000 records the job started on Friday and is still running on Monday.

**Write `find_same(records, same, cap)`.** A record is a dict with `id`, `name` (never empty, cleaned, small letters), `phone` (at least four digits as text, or `None`) and `born` (a year, or `None`). `same(a, b)` is the slow comparison of two records; it returns `True` or `False`. The driver counts its calls.

Put the records into **blocks**:

- a phone block: all records with the same **last four digits** of the phone. No phone, no phone block;
- a name block: all records with the same **first three letters** of the name (the whole name if it is shorter) **and** the same `born`. No year, no name block.

A block with **more than `cap`** records is skipped: it comes from a value that everybody has, like the camp's own phone. Its records can still meet in another block.

Two records are compared if they stand together in at least one block that is not skipped. Call `same` for each such pair **exactly once**, even if they share two blocks, and for no other pair. The order of the two records does not matter.

Return the list of all pairs `[id, id]` for which `same` said `True`, in any order.

The program around your function plays the slow comparison: it knows from the case which records belong to one person.

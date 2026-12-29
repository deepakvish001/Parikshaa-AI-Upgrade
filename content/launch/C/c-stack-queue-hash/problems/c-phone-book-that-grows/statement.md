**Write `putNumber` and `findNumber`** for a phone book that maps each patient id to one number. It is a table of **buckets**, each a linked list.

- An id goes into bucket `id % m`, where `m` is the number of buckets. At the start `m = 1`.
- A new id is put at the **head** of its list. For an id already there, only the number changes; the node stays where it is.
- Right after a new id is added, if the number of ids is **more than `2 * m`**, the table grows to `2 * m + 1` buckets.
- To grow, walk the old buckets `0, 1, ..., m-1`, each list from head to tail, and put every node at the head of its new list.

`int putNumber(Book *b, int id, int num)` stores the number and returns the new bucket count if this call made the table grow, else `0`. `int findNumber(const Book *b, int id, int *pos)` returns the number and sets `*pos` to the place of the node in its list (head is `1`), or returns `-1` if the id is not there.

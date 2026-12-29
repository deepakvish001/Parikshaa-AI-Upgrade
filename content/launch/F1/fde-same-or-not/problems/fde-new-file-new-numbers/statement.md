**Write `carry_numbers(old, groups, next_number)`**: number this month's patient groups so that patients keep their old numbers.

Every month the records of opticians and eye camps are matched again; the records of one patient make a group. The first version just numbered the groups 1, 2, 3, … each time, so patient 17 was suddenly somebody else.

- `old`: a dict from a record's key to its patient number of last month.
- `groups`: this month's groups, each a list of record keys. Every key is in one group only. New records are not in `old`, and records of `old` may be gone.
- `next_number`: the first number never given to anybody.

The rules:

1. Every old number has one **heir**: the group with the most records that had this number. For equal counts, the group that comes first in `groups`. If all its records are gone, there is no heir and nothing happens.
2. A group that is the heir of one or more numbers keeps the **smallest**. The others have **moved** to that number.
3. A group that is nobody's heir gets a new number: `next_number`, then one more for the next such group, in the order of `groups`.

**Return a dict**:

- `numbers`: the number of each group, in order;
- `moved`: pairs `[before, now]`, an old number and the number it moved to;
- `next_number`: the first number that is free now.

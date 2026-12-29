Every month the records of the opticians and of the eye camps are matched again, and records of one patient make a group. The first version simply numbered the groups 1, 2, 3, … each time. In April patient 17 was suddenly somebody else, and the printed patient slips were worthless.

**Write `carry_numbers(old, groups, next_number)`** so that patients keep their numbers:

- `old` is a dict from a record's key to the patient number it had last month;
- `groups` is this month's list of groups; a group is a list of record keys, and every key is in one group only. New records are not in `old`, and records of `old` may be gone;
- `next_number` is the first number that was never given to anybody.

The rules:

1. Every old number has one **heir**: the group that holds the most records which had this number. For the same count, the group that stands first in `groups`. A number whose records are all gone has no heir; nothing happens to it.
2. A group that is the heir of one or more numbers keeps the **smallest** of them. The others have **moved** to that number.
3. A group that is nobody's heir gets a new number: `next_number`, then one more for the next such group, in the order of `groups`.

Return a dict: `numbers`, the number of each group in order; `moved`, a list of pairs `[before, now]`, an old number and the number it moved to; `next_number`, the first number that is free now.

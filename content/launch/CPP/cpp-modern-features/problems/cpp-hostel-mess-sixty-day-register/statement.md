A hostel mess keeps, for each of `n` students, which of the days `1` to `60` the student ate there. At the start nobody has eaten.

**Write the class `Register`, which keeps one `bitset<60>` per student.**

- `Register(int n)`
- `void mark(int s, int day)` and `void unmark(int s, int day)` set the day to eaten or not eaten.
- `void flip(int s)` turns every day of student `s` around.
- `int days(int s)` is the number of days `s` ate.
- `int both(int a, int b)` is the number of days on which both ate.
- `int nobody()` is the number of days on which no student ate.
- `bool full(int s)` tells if `s` ate on all 60 days.
- `string show(int s)` gives 60 characters, `1` or `0`, with **day 1 first**.

The program that reads the commands is written for you.

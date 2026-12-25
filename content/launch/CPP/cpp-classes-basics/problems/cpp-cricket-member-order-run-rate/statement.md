A club keeps a record of each bowling spell. To check the clerk, every value is announced at the moment it is filled into the record. The order of the announcements is fixed: **balls, then runs, then economy**.

The program already has `int note(const char* label, int value)`: it prints the label and the value and returns the value.

**Write the class `Spell`** with the constructor `Spell(int runs, int overs, int extra)`. Note that the parameters come in another order than the announcements. The class holds:

- balls bowled: `overs * 6 + extra`, announced as `balls`;
- runs given, announced as `runs`;
- economy: runs per over times 100, that is `runs * 600 / balls` rounded down, or `0` when there are no balls; announced as `economy`.

Each value goes through `note` exactly once. It also has `int economy() const` and `int balls() const`.

C++ fills members in the order they are **declared in the class**, not the order you write them in the initialiser list.

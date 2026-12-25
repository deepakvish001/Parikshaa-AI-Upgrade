The festival timetable has `n` rows, one for each stage. A row is a word: each letter is the programme of one time slot. The organiser wants to try changes on a **copy** while the printed timetable stays as it was.

**Write these two functions.**

- `char **copyTimetable(char **rows, int n)` returns a new timetable with the same `n` words. Nothing may be shared: changing a letter or swapping rows in one must never show in the other.
- `void freeTimetable(char **rows, int n)` frees a timetable made this way, rows and all.

The program around them is written for you. It builds the first timetable, calls `copyTimetable` once, then changes the copy and the first one, prints both and frees both with your function.

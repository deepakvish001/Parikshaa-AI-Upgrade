Build a line where a new student joins right behind their classmates, and students can be served or leave.

Build the class `TuckLine` with three operations:

- `J s c`: student `s` of class `c` joins. If someone of class `c` is in the line, `s` stands **right behind the last of them**. Otherwise `s` goes to the end. If `s` is already in the line, nothing happens.
- `S`: the student at the front is served and leaves.
- `L s`: student `s` leaves, from any place in the line. If `s` is not in the line, nothing happens.

A student who has left can join again, with any class.

**For every `S`, print the number of the student served, or `-1` if the line is empty.**

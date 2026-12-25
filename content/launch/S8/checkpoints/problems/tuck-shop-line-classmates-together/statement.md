At the school tuck shop there is one line. Classmates like to stand together. Build the class `TuckLine` with three operations:

- `J s c`: student `s` of class `c` joins. If someone of class `c` is in the line, `s` stands **right behind the last of them**. Otherwise `s` goes to the end of the line. If `s` is already in the line, nothing happens.
- `S`: the student at the front is served and leaves.
- `L s`: student `s` gives up and leaves, from any place in the line. If `s` is not in the line, nothing happens.

**For every `S`, print the number of the student served, or `-1` if the line is empty.**

A student who has left can join again, with any class.

A hostel mess writes down how many rupees each student owes. The warden reads the book in dictionary order of names, one student at a time.

**Write the class `MessBook`** with these functions:

- `void eat(const string& name, int rupees)` adds to the dues of `name`.
- `long long dues(const string& name)` returns what `name` owes, or `0` for a name that is not in the book. It must not write the name in.
- `bool pay(const string& name)` removes `name` from the book and returns `true`, or returns `false` if the name is not there.
- `string after(const string& word)` returns the first name in the book that comes **after** `word` in dictionary order, or `none`. `word` itself need not be in the book.
- `int people()` returns how many names are in the book.

The program around the class is written for you. All requests arrive mixed, so every function has to be quick.

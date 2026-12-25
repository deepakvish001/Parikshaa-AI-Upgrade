Students wait in a line at the hostel mess. The warden keeps the line as a list of names.

**Write the three methods of `MessQueue`**, which work on the `ArrayList<String> line` (the front is first):

- `void join(String name)`: the student stands at the end.
- `void cutIn(int place, String name)`: the student stands so that they are number `place` in the line, counting from `1`. Everyone from that place moves one step back. If `place` is more than one past the last student, the student stands at the end.
- `String serve()`: the front student leaves the line and their name is returned. If the line is empty, return `-`.

The program reads `q` operations, prints what every `serve` returns, and at the end prints the line.

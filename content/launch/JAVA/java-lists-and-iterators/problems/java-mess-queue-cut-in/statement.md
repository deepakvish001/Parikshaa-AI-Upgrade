Write the three methods of `MessQueue`, which work on the `ArrayList<String> line` (the front is first).

- `void join(String name)`: the student stands at the end.
- `void cutIn(int place, String name)`: the student becomes number `place` in the line, counting from `1`; everyone from that place moves one step back. If `place` is more than one past the last student, stand at the end.
- `String serve()`: the front student leaves and their name is returned; `-` if the line is empty.

The program reads `q` operations, prints what every `serve` returns, and at the end prints the line.

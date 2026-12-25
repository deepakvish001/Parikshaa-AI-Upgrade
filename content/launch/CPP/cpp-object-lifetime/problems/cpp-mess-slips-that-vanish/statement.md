A hostel mess writes a paper slip for each request. **Write the class `Slip` and the function `serve`.**

`Slip(const string& name)` prints `write <name>`. When a slip is destroyed it prints `tear <name>`. It has a method `string owner() const`.

Two functions are given: `show(const Slip& s)` prints `read <name>`, and `ring()` prints `bell`. `void serve(int kind, const string& name)` makes exactly one slip and rings the bell exactly once:

- kind `1`: the slip is never read and is torn at once, before the bell.
- kind `2`: the slip is read with `show` and torn right after that, before the bell.
- kind `3`: the slip is read with `show`, the bell rings, and only then is it torn.
- kind `4`: the bell rings first; then the slip is written, read and torn.

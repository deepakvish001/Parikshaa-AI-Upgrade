In `string-patterns` you built a new string for the answer. Interviewers often add 1 rule: **do it in place**, with O(1) extra space. 2 pointers make that possible: a **read** pointer r that looks at every character once, and a **write** pointer w that marks where the next kept character goes. The rule that keeps it safe: **w never passes r**, so you never overwrite a character you have not read yet.

**Squeeze spaces.** For each r, copy `s[r]` to `s[w]` if it is not a space. For a space, write 1 space only if w > 0 and the last written character is not a space. At the end, drop 1 trailing space. "  bus  stop " becomes "bus stop".

**Reverse the word order.** After squeezing, reverse the whole string, then reverse each word back:

| step | text |
|---|---|
| squeezed | `bus stop near` |
| whole string reversed | `raen pots sub` |
| each word reversed back | `near stop bus` |

Each character is swapped 2 times, so this is O(n) time and O(1) extra space.

**Compress runs.** For each run of the same character, write the character, then its count if the count is more than 1: "aaab" becomes "a3b". This is safe in place because a run of k ≥ 2 characters needs 1 + (digits of k) places, and that is never more than k. The run "cccccccccccc" has 12 characters and needs 3 places: `c12`. So w stays at or behind the place r has reached.

The same 2-pointer idea removes characters ("drop every digit"), and it is the same tool you used for arrays in `array-in-place-tricks`.

**C++ and Java differ here.** A C++ `string` is mutable: change `s[w]`, then `s.resize(w)`. A Java `String` is immutable: `s.charAt(i)` reads but nothing writes. Copy it once into a `char[]`, work on the array, and build the answer with `new String(a, 0, w)`.

**Worked example 4** in the next section runs both jobs on lines from a Bhopal bus stand board, read from input.

Return a corrected copy of a student's ID code. Strings cannot be edited, so every old version stays.

**Write the function `change_letter(code, p, c)`** that returns a copy of `code` with the character at position `p` replaced by `c`. Positions start at `0`. A negative `p` counts from the end, so `-1` is the last character. A position is **valid** if `-n ≤ p < n`, where `n` is the length of `code`. If `p` is not valid, return the code unchanged.

The program keeps every version. Version `0` is the first code; each correction picks an older version `v`, a position `p` and a new character `c`, and makes a **new version**, numbered `1`, `2`, `3` and so on. It prints each new version, and at the end version `0`.

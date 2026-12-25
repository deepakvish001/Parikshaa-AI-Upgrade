The school office keeps **every version** of a student's ID code, and no old version is ever edited. Version `0` is the first code. Each correction picks an older version `v`, a position `p` and a new character `c`, and makes a **new version**, numbered `1`, `2`, `3` and so on.

**Write the function `change_letter(code, p, c)`** that returns a copy of `code` with the character at position `p` replaced by `c`. Positions start at `0`. A negative `p` counts from the end, so `-1` is the last character. A position is **valid** if `-n ≤ p < n`, where `n` is the length of `code`. If `p` is not valid, return the code unchanged.

The program around the function is written for you. It prints each new version, and at the end it prints version `0`.

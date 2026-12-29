**Print the number of vowels and the number of consonants in a line.**

The vowels are `a`, `e`, `i`, `o`, `u`, small or capital. A consonant is **any other letter**, so `y` is a consonant here. Digits, spaces, commas and other signs are **not letters** and are not counted.

Write three functions:

- `isVowel(c)` returns true if `c` is a vowel, small or capital;
- `countVowels(s)` returns how many characters of line `s` are vowels;
- `countConsonants(s)` returns how many characters of `s` are letters but not vowels.

The surrounding program reads the whole line, spaces included, and prints the two counts. With no letters it prints `0 0`.

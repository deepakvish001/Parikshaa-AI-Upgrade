The school reading club in Indore plays a game every Friday. Ms. Fernandes writes one line on the board, and the children count its **vowels** and its **consonants**.

The vowels are `a`, `e`, `i`, `o` and `u`, small or capital. A consonant is **any other letter**, small or capital, so `y` is a consonant here. Digits, spaces, commas and other signs are **not letters**, so they are not counted at all.

**Print the number of vowels and the number of consonants in the line.**

Write three functions:

- `isVowel(c)` returns true if the character `c` is a vowel, small or capital;
- `countVowels(s)` returns how many characters of the line `s` are vowels;
- `countConsonants(s)` returns how many characters of `s` are letters but not vowels.

The program around them reads the whole line, spaces included, and prints the two counts. If the line has no letters, print `0 0`.

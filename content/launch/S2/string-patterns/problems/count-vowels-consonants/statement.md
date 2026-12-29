You get `t` words, in small letters, capitals or mixed, like `Idli` or `SKY`. **For each word, print the number of vowels and the number of consonants.** The vowels are `a`, `e`, `i`, `o` and `u`, **small or capital**. Every other letter is a consonant, and that includes **`y`**: here `y` and `Y` are consonants.

Write two functions:

- `isVowel(c)` returns true if the letter `c` is a vowel, small or capital;
- `countVowels(w)` returns how many letters of the word `w` are vowels, and it should use `isVowel`.

The program around them reads the words and, for each word, prints `countVowels(w)` and the length of `w` minus that count.

Every word has at least 1 letter and only English letters. A word with no vowel prints `0` as its first number.

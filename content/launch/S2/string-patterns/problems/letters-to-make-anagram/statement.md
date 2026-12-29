You get `t` pairs of words. You may remove letters from **both** words, so that what is left of the two holds **exactly the same letters, the same number of times**: **anagrams** of each other. The order does not matter. **For each pair, print the fewest letters that must be removed in total.**

Write the function `lettersToDelete(a, b)`. It gets the two words and returns that number. The program around it reads the pairs and prints what your function returns.

If the two words are already anagrams, the answer is `0`. Removing every tile is allowed: two empty piles count as anagrams. Every word has at least 1 letter, and only small letters.

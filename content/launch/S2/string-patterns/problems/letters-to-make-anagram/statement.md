At the Dussehra mela in Mysuru, a stall runs a game with wooden letter tiles. Meena gets a row of tiles that spells one word, and Arif gets a row that spells another. To win a prize, they must **remove some tiles** so that the two piles that are left hold **exactly the same letters, the same number of times**: in other words, what is left of the two words must be **anagrams** of each other. The order of the tiles does not matter.

Every removed tile costs a point, so they want to remove **as few tiles as possible**. They may remove tiles from **both** words.

You get `t` pairs of words. **For each pair, print the fewest tiles that must be removed in total.**

Write the function `lettersToDelete(a, b)`. It gets the two words and returns that number. The program around it reads the pairs and prints what your function returns.

If the two words are already anagrams, the answer is `0`. Removing every tile is allowed: two empty piles count as anagrams. Every word has at least 1 letter, and only small letters.

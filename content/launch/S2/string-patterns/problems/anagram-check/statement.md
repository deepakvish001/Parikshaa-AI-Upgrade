The Sunday edition of a Bhopal newspaper has a puzzle corner called **Shabd Ulat-Pulat**. Each puzzle shows two words, and readers must say whether the second word is an **anagram** of the first: the same letters, each used the **same number of times**, only in a different order. `tap` and `pat` are anagrams. `aab` and `abb` are not, because the counts differ.

The puzzle editor wants a program to check her answer key.

You get `t` pairs of words. **For each pair, print `YES` if the two words are anagrams of each other and `NO` if they are not.**

Write the function `isAnagram(a, b)`. It gets the two words and returns true or false. The program around it reads the pairs and prints `YES` or `NO` for each.

Every word has at least 1 letter, and only small letters. A word is an anagram of itself. Two words of different lengths are never anagrams.

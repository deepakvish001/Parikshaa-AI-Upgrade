2 words are anagrams when they have the same letters, each the same number of times: "earth" and "heart". In `string-patterns` you checked 1 pair. Now you get a whole list and must **group** the words. Comparing every pair costs n²/2 checks. The better way gives each word a **key**, so that 2 words get the same key exactly when they are anagrams. Then a hash map from key to list of words does the grouping in 1 pass.

**Key 1: the sorted copy.** Sort the letters: "earth", "heart" and "hater" all become "aehrt". This is easy to write and works for any characters. It costs O(L log L) per word.

**Key 2: the 26 counts.** Count each letter from a to z, then turn the counts into a string. "keen" has e 2, k 1, n 1, so its key can be `e2k1n1`. It costs O(L + 26) per word, which wins for long words. It works only when the alphabet is small and known, like lowercase letters.

The counts string must not be ambiguous. If you join the raw counts with nothing between them, 26 numbers like 1, 11 and 11, 1 can run together into the same text. Put a letter or a `#` between the counts, or store each count as 1 character. Worked example 1 writes the letter, then its count.

**A key that looks fine but is wrong:** the sum of the letter codes. "ad" gives 97 + 100 = 197 and "bc" gives 98 + 99 = 197, but they are not anagrams. A key must be equal **only** for anagrams; a sum, a product or an XOR loses information.

**Worked example 1.** A sign painter in Lucknow has 12 boards with 1 word each. Boards with anagram words share 1 set of letter stencils. The program prints both keys for every word, then the groups in the order their first word appeared. Both keys give 5 groups. The last line shows the weak sum key giving "ad" and "bc" the same number.

The groups come out in first-seen order because the program keeps an `order` list in C++ and a `LinkedHashMap` in Java. A plain hash map prints in an order that is not fixed, and C++ and Java would not agree.

You get `n` words, one on each chit. **Count the pairs of chits whose words are anagrams of each other.** Two words are **anagrams** when one can be made from the letters of the other, using **every letter exactly as many times** as it appears. Such a pair of chits is called a **jodi**.

For example, `nadi` and `dina` make a jodi: both have one `n`, one `a`, one `d` and one `i`. But `din` and `dil` do not, and `aab` and `abb` do not either, because the letter counts differ.

Two chits with the **same word** also make a jodi. A chit never makes a jodi with itself, and the pair of chits 1 and 2 is the same jodi as the pair 2 and 1, so it is counted once.

**How many jodis are there among the `n` chits?** Count every pair of chits `i < j` whose words are anagrams.

If no two words are anagrams, print `0`.

The starter code gives only the skeleton. You write the reading, the solving and the printing.

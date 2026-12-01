In `string-patterns` you counted letters, reversed words and checked palindromes on 1 word at a time. Interviews take the same tools and ask harder questions. This chapter teaches 5 patterns that come up again and again.

| the question | the pattern | time |
|---|---|---|
| which words are anagrams of each other? | 1 key per word: a sorted copy, or the 26 letter counts | O(n · L log L) or O(n · L) |
| how do I send a list of strings as 1 string? | a length prefix: `4#chai` | O(total length) |
| what number does this text hold, and does it fit? | parse digit by digit, check the limit before it breaks | O(length) |
| what is the longest palindrome inside a string? | expand around each of the 2n - 1 centres | O(n²) |
| can I change the string without a second copy? | a read pointer and a write pointer | O(n), O(1) extra |

Here n is the length of the string, and L is the length of 1 word.

These are not puzzles. A phone keyboard groups words with the same letters to suggest fixes. A billing app sends a list of item names to a server as 1 message, and an item name can hold any character. A form reads "-42" from a text box and must refuse "99999999999" instead of storing a wrong number. A DNA tool looks for mirror patterns. A text editor squeezes extra spaces without making a copy of a long file.

Each pattern also has a trap. A weak key joins words that are not anagrams. A plain separator breaks when the data holds that separator. A 32-bit number wraps silently. A palindrome search that tries only odd centres misses "abba". An in-place write can overwrite a character before it is read.

> **Note:** All 5 patterns run on plain strings and a hash map at most. What you must get right is the small detail in each one, and this lesson spends its time there.

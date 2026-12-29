At an eye camp the volunteer writes the name as he hears it. In the opticians' system the same patient is `Lakshmi Chaudhary`, on the camp sheet `Laxmi Chowdhari`. But `Ramesh` and `Rakesh` are two different men, and the first version of the search kept mixing them up.

**Write `alike(a, b)`**: `True` if two names may be the same, else `False`.

**Words.** Make the letters small, and treat everything that is not a letter `a` to `z` as a space. Split into words and throw away the titles `shri`, `smt`, `km` and `dr`. If no word is left in one of the names, the answer is `False`.

**Key.** Turn every word into its key, in this order:

1. Replace, one after the other, everywhere in the word: `ksh` by `x`, `ph` by `f`, `ee` by `i`, `oo` by `u`, `w` by `v`, `z` by `j`, `y` by `i`, `au` by `o`, `ou` by `o`, `ov` by `o`.
2. Remove every `h` that is not the first letter.
3. Where the same letter stands two or more times in a row, keep it once.

`lakshmi` becomes `laxmi`, `chaudhary` and `chowdhari` both become `codari`.

**Two words are alike** if their keys are equal, or if all of this holds: both keys have **at least 5** letters, their first letters are the same, their last letters are the same, and

- one key is the other with one letter left out, or
- they become equal when two neighbouring letters of one key are swapped.

A **changed** letter is not alike: that is how `rames` and `rakes` stay apart.

**Two names are alike** if they have the same number of words and each word is alike to the word in the same place.

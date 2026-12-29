**Write `alike(a, b)`**: return `True` if two names may be the same name, else `False`.

Eye-camp volunteers write names as they hear them: the opticians' `Lakshmi Chaudhary` is `Laxmi Chowdhari` on the camp sheet. But `Ramesh` and `Rakesh` are two different men.

**Words.** Make the letters small and treat everything that is not `a` to `z` as a space. Split into words and drop the titles `shri`, `smt`, `km` and `dr`. If one of the names has no word left, the answer is `False`.

**Key.** Turn each word into its key, in this order:

1. Replace one after the other, everywhere in the word: `ksh` by `x`, `ph` by `f`, `ee` by `i`, `oo` by `u`, `w` by `v`, `z` by `j`, `y` by `i`, `au` by `o`, `ou` by `o`, `ov` by `o`.
2. Remove every `h` that is not the first letter.
3. Where the same letter stands several times in a row, keep it once.

So `lakshmi` becomes `laxmi`, and `chaudhary` and `chowdhari` both become `codari`.

**Two words are alike** if their keys are equal. They are also alike if both keys have **at least 5** letters, the same first letter and the same last letter, and

- one key is the other with one letter left out, or
- swapping two neighbouring letters of one key makes them equal.

A **changed** letter is not alike: `rames` and `rakes` stay apart.

**Two names are alike** if they have the same number of words and each word is alike to the word in the same place.

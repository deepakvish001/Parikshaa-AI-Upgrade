**Count the walks that spell a word of the list.**

- `n` huts are joined as a tree. Hut `1` is the gate. Every other hut `i` is joined to an earlier hut `p` (`p < i`) by a trail with a lowercase letter.
- A **walk** starts at any hut and only goes away from the gate, over at least one trail. It spells the letters of its trails in order.
- There is a list of `m` warning words.
- Two walks are different if their start or end huts differ. A word written twice in the list does not count a walk twice.

Write `countWarnings(n, parent, letter, words)` (in Python and C: `count_warnings`) that returns this count.

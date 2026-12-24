A forest has `n` huts joined as a tree. Hut `1` is the gate. Every other hut `i` is joined to an earlier hut `p` (`p < i`) by a trail, and a lowercase letter is painted on that trail.

A **walk** starts at any hut and only goes away from the gate, over at least one trail. It spells the letters of its trails in order. The rangers have a list of `m` warning words.

**Count the walks that spell a word of the list.** Two walks are different if their start or end huts differ. A word written twice in the list does not count a walk twice.

Write the function `countWarnings(n, parent, letter, words)` (in Python and C: `count_warnings`) that returns this count.

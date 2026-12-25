In a school treasure hunt, each card has a word of small English letters. The game master has a **letter wheel**. One turn changes every letter of a card to the next letter: `a` becomes `b`, `b` becomes `c`, and `z` becomes `a`.

Two cards **match** if you can turn the first card some number of times (zero or more, all its letters together) and then **rearrange** its letters to get the second card.

For example, `az` and `ab` match: one turn makes `az` into `ba`, and rearranging gives `ab`.

**Count the pairs of cards that match.** A pair is two different cards (positions `i < j`). Two cards with the same word are still two cards.

Write the function `matchingPairs(words)` (in Python and C: `matching_pairs`) that returns the number of pairs.

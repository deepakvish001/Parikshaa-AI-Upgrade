For each place, find how many letters must be typed before the display suggests it for the first time.

- There are `n` different places. Each has a number: the tickets sold to it.
- A place name is typed letter by letter. After every letter, and also before the first, the display shows **one** suggestion.
- It is the place with the most tickets among those starting with the typed letters. On equal tickets, the name first in dictionary order.

**Return the number of letters for each place.** It can be `0`. If the place is never shown, even after its whole name, the answer is `-1`.

Write the function `lettersNeeded(names, tickets)` (in Python and C: `letters_needed`).

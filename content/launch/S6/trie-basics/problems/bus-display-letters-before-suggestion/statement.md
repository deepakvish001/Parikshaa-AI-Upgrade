A bus has an electric destination display that knows `n` different places. Each place has a number: the tickets sold to it.

The conductor types a place name letter by letter. After every letter, and also before the first one, the display shows **one** suggestion: among the places that start with the typed letters, the one with the most tickets. If two have equal tickets, it shows the name that comes first in dictionary order.

**For each place, find how many letters must be typed before the display shows it for the first time.** The answer can be `0`. If it is never shown, even after the whole name is typed, the answer is `-1`.

Write the function `lettersNeeded(names, tickets)` (in Python and C: `letters_needed`).

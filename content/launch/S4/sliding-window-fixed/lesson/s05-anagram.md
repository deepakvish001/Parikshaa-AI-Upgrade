Two strings are **anagrams** when they have the same letters with the same counts: `dal`, `lad` and `adl`. So "is this window a rearrangement of the word?" is a frequency question. The window size is the word's length.

A simple way: keep counts for the window and for the word, and compare all 26 counts after each slide. That is O(26n), which is fine.

A neater way keeps 1 table and 1 number:

- `diff[c]` = count of c in the window minus count of c in the word. Start with `diff[c] = -(count in word)`.
- `bad` = how many letters have `diff[c] != 0`.

When a letter changes, check it before and after. If it was 0, `bad++`. If it is 0 now, `bad--`. The window matches exactly when `bad == 0`.

On a school bus in Bhopal, children play a game. They read a line of letters, `aldladdxlaadlad`, and look for every 3 letters side by side that can be rearranged into `dal`. **Worked example 3** finds 6 matches in 13 windows: at positions 1, 3, 4, 11, 12 and 13.

Look at position 5: `add`. It uses only the letters a and d, but d twice and no l. Same letters are not enough. The counts must match.

> **Note:** Matches can overlap. Positions 11, 12 and 13 are 3 matches that share letters.

Count how many letter strings a digit note with smudged digits can stand for. In the code, `A` is `1`, `B` is `2`, and so on up to `Z`, which is `26`.

- The numbers are written one after another with no spaces, so `12` may mean `AB` or `L`.
- Each smudge is shown as `*`. A `*` hides exactly one digit from `1` to `9`, never `0`.
- A code never starts with `0`.

**Count how many letter strings the note can stand for**, over all ways to fill the stars and to cut the digits into codes. The count is taken as separate for each choice of digits and cuts, and is given modulo `1000000007`.

Write the function `countReadings(note)` (in Python and C: `count_readings`) that returns this number.

**Example 4: three values on one line.** A gully cricket scoreboard shows a team's name, runs and wickets like `Tigers 142/6`. The input is `Tigers 142 6`. The starter reads a word and two numbers.

Watch the slider. `cin` (or `in.next()` and `in.nextInt()` in Java) reads the input **one piece at a time, in order**, skipping the spaces between pieces. Then one print statement sends five pieces in a row: `team`, a space, `runs`, a slash, `wickets`.

| After | team | runs | wickets | printed |
|---|---|---|---|---|
| read team | Tigers | – | – | – |
| read runs | Tigers | 142 | – | – |
| read wickets | Tigers | 142 | 6 | – |
| print | Tigers | 142 | 6 | `Tigers 142/6` |

Notice what is **not** printed: no space around the slash. The pieces are glued exactly as the output format shows.

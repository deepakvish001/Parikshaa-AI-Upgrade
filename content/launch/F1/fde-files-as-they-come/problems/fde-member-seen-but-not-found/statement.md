**Find the bug.** The village centres send their member lists to the dairy cooperative, one member a line: the code, a comma, the name. Our program loads a list and looks codes up in it. This is what the clerk tells you:

> `V7 001` is the very first line on my screen, but the program says it is not there. `V7 002` works. Last week I put the lists of three villages into one file, and now more members are missing. Some I find on one day and not on the next. The names look right.

**Repair `load_members(text)`.** It is in the editor as the clerk uses it. It returns a dict from code to name. A code and a name must be what a **person sees** on the screen:

- Two characters take no room on the screen: `U+FEFF` and `U+200B`. They are never part of a code or a name, wherever they stand.
- The space `U+00A0`, the space `U+202F` and the tab look like a space and count as one. In a code and in a name, several spaces in a row are one space, and there is none at the ends.
- Everything else stays as it came, also the joiner `U+200D`, which gives some Hindi names their right shape.
- The first comma of a line ends the code. A name may have commas.
- A line on which nothing is to be seen is skipped. If a code comes twice, the later line counts.

The program around your function looks up the codes that the clerk typed.

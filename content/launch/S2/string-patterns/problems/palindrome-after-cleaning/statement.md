Every Sunday, the local FM station runs a quiz called **Ulta Pulta**. Listeners send lines that read the same from both ends, and the host, RJ Meenal, reads the best ones on air. Many lines are not perfect: they have spaces, commas, capital letters and even numbers. RJ Meenal has a rule for checking them.

**Keep only the letters and the digits. Treat a capital and its small letter as the same. Then the line must read the same from left to right and from right to left.**

So `Top spot!` is fine: it becomes `topspot`. But `Rotor 2` is not: it becomes `rotor2`, and the `2` has no partner.

You get `t` lines. **For each line, print `YES` if it passes the rule and `NO` if it does not.**

Write the function `isCleanPalindrome(line)`. It gets one whole line and returns true or false. The program around it reads the lines and prints `YES` or `NO`.

Digits count, just like letters: `1a2` is `NO`. Spaces and punctuation are ignored. A line with no letters and no digits at all, like `.,!?`, leaves nothing to check, and the answer is `YES`. Lines can be up to `10^5` characters long, so try to check a line without building a cleaned copy of it.

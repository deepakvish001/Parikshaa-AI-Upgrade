You get `t` lines. A line passes when this holds: **keep only the letters and the digits, treat a capital and its small letter as the same, and then the line reads the same from left to right and from right to left.** **For each line, print `YES` if it passes and `NO` if it does not.**

For example, `Top spot!` is fine: it becomes `topspot`. But `Rotor 2` is not: it becomes `rotor2`, and the `2` has no partner.

Write the function `isCleanPalindrome(line)`. It gets one whole line and returns true or false. The program around it reads the lines and prints `YES` or `NO`.

Digits count, just like letters: `1a2` is `NO`. Spaces and punctuation are ignored. A line with no letters and no digits at all, like `.,!?`, leaves nothing to check, and the answer is `YES`. Lines can be up to `10^5` characters long, so try to check a line without building a cleaned copy of it.

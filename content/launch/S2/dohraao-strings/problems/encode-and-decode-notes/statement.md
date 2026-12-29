You encode lowercase words into short codes, and decode codes back into words.

To **encode** a word, write every **run** of the same letter next to each other as the letter followed by the length of the run. A run of length **1** is written as the **bare letter**, with no number. For example, `aaabcc` has the runs `aaa`, `b` and `cc`, so it is encoded as `a3bc2`. The word `bookkeeper` is encoded as `bo2k2e2per`.

To **decode**, turn a code back into its word. A count can have **many digits**: `p12` means 12 copies of `p`. A letter with no count after it means **one** copy.

You get `t` lines. Each line is either `E word` (encode this word) or `D code` (decode this code).

**For each line, print the encoded code or the decoded word.**

Every code you are asked to decode was made by the same rule, so a count is always at least 2 and has no leading zeros, and two neighbouring runs always have different letters.

The starter code gives only the skeleton. You write the reading, the solving and the printing.

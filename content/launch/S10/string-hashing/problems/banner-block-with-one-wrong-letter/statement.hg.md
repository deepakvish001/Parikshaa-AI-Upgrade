Tumhare paas `n` small letters ki ek strip hai. Har order position `l` se `r` tak ka hissa leta hai.

**Har order ke liye sabse chhoti block length `d` batao** jisse:

- hisse ki length `d` se poori bhaag ho, aur
- hisse ka **zyada se zyada ek letter** badal kar wo `d` letters ke ek hi block ki `length / d` copies ban jaye.

Orders strip ko badalte nahi.

Function `smallestBlocks(s, orders)` likho (Python me: `smallest_blocks`; C me: `smallest_blocks(s, q, l, r, out)`) jo har order ka jawab de.

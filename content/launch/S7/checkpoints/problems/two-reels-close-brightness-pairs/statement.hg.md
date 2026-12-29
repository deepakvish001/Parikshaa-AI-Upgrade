Reel A aur reel B ke frames ko bina cross kiye jodo taaki total score sabse bada ho.

- Reel A me `n` brightness values `a` hain, reel B me `m` values `b`.
- Har frame **zyada se zyada ek** jodi me aa sakta hai.
- Jodiyan cross nahi karti: A ka frame `i`, B ke frame `j` se juda ho, to A ka baad wala frame B ke baad wale se hi jud sakta hai.
- Do frames tabhi judte hain jab brightness ka farak **zyada se zyada `d`** ho.
- Farak `g` wali jodi `d + 1 - g` points deti hai.

**Sabse bada total score lautao.**

Function `bestMatch(d, a, b)` likho (Python aur C me: `best_match`) jo ye score lautaye.

Ek projectionist ke paas ek hi film ke do purane reels hain. Reel A me `n` frames ki brightness values `a` hain, aur reel B me `m` values `b`.

Wo A ke frames ko B ke frames se jodna chahta hai. Har frame **zyada se zyada ek** jodi me aa sakta hai, aur jodiyan cross nahi kar sakti: agar A ka frame `i`, B ke frame `j` se juda hai, to A ka baad wala frame B ke baad wale frame se hi jud sakta hai. Do frames tabhi jud sakte hain jab unki brightness ka farak **zyada se zyada `d`** ho.

Farak `g` wali jodi ko `d + 1 - g` points milte hain, yaani paas wale frames ko zyada.

**Sabse bada total score batao.**

Function `bestMatch(d, a, b)` likho (Python aur C me: `best_match`) jo ye score lautaye.

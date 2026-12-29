`k` random switch presses ke baad jalte hisson ki expected ginti nikaalo.

`n` lamps ek line me hain, `1` se `n`, saare band. `m` switches hain. Switch `j` `left[j]` se `right[j]` tak har lamp ko palat-ta hai.

Switches `k` baar dabaye jaate hain. Har baar `m` me se ek barabar chance se, independently chuna jaata hai. Same switch dobara aa sakta hai.

**Glowing stretch** saath wale jale lamps ka sabse bada block hai.

**Glowing stretches ki expected ginti modulo `998244353` lautao.** Jawab fraction `P/Q` hai. `P · Q⁻¹ mod 998244353` print karo, jahan `Q⁻¹` wo number hai jiske liye `Q · Q⁻¹ = 1` modulo `998244353`.

Function `glowingStretches(n, k, left, right)` likho (Python aur C me: `glowing_stretches`).

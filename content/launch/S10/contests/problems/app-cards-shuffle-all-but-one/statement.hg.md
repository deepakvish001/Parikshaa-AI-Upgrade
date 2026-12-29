Har raat ek hi shuffle dohraaya jaata hai. Wo pehli raat nikaalo jab nazar wale cards me se zyada se zyada ek apne chahe hue slot se bahar ho.

- `n` slots hain, number `1` se `n`, har ek me ek card.
- `p` ek permutation hai. Har raat slot `i` wala card slot `p[i]` par jaata hai. Saare cards ek saath chalte hain.
- `k` cards par nazar hai. Raat `0` (kisi shuffle se pehle) par card `j` slot `start[j]` me hai, aur uska chaha hua slot `want[j]` hai. `t` shuffles ke baad raat `t` hoti hai.

Raat tab chalegi jab **nazar wale cards me se kam se kam `k - 1` apne chahe hue slots me hon**. Bahar wala card koi bhi ek ho sakta hai.

**Aisi sabse chhoti raat `t` batao, `0 ≤ t ≤ T`.** Agar koi nahi, to jawab `-1` hai.

Function `firstNight(n, k, T, p, start, want)` likho (Python aur C me: `first_night`) jo ye lautaye. Function me lists index `0` se shuru hoti hain, aur unke andar slot numbers `1` se `n` hi hain.

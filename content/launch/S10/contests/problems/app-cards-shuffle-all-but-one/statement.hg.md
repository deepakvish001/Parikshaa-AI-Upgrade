Ek startup ke app ki home screen par `n` slots hain, number `1` se `n`, har ek me ek card. Har raat app cards ko ek hi niyam se shuffle karta hai: slot `i` wala card slot `p[i]` par chala jaata hai. Saare cards ek saath chalte hain, aur `p` ek permutation hai.

Team launch ke liye `k` cards par nazar rakhti hai. Raat `0` (kisi shuffle se pehle) par nazar wala card `j` slot `start[j]` me hai, aur team use slot `want[j]` me chahti hai. `t` shuffles ke baad raat `t` hoti hai.

Launch us raat ho sakta hai jab **nazar wale cards me se kam se kam `k - 1` apne chahe hue slots me hon**. Jo card jagah par nahi, wo unme se koi bhi ek ho sakta hai.

**Sabse chhoti raat `t` batao, `0 ≤ t ≤ T`, jis par launch ho sakta hai.** Agar aisi koi nahi, to jawab `-1` hai.

Function `firstNight(n, k, T, p, start, want)` likho (Python aur C me: `first_night`) jo ye lautaye. Function me lists index `0` se shuru hoti hain, aur unke andar slot numbers `1` se `n` hi hain.

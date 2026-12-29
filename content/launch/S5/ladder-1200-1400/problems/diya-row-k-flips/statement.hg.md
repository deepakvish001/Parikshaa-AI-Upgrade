`n` diyon ki ek row string `s` me likhi hai: `s[i] = 1` matlab diya `i` jala hai, aur `s[i] = 0` matlab bujha hai.

Remote ka ek **press** theek `k` **padosi** diyon ka block `j, j + 1, ..., j + k - 1` chunta hai aur sabko **flip** karta hai: jala hua bujh jaata hai aur bujha hua jal jaata hai. Block row ke andar hona chahiye, yaani `0 ≤ j ≤ n - k`.

**Saare diye jalane ke liye kam se kam presses print karo, ya `-1` agar ho hi nahi sakta** (sab pehle se jale hon to `0`).

Jaise `k = 3` aur row `00010110` me teen presses kaafi hain: diya 0, diya 4 aur phir diya 5 se shuru hone wale blocks par. Kam se nahi hota.

`fewestFlips(s, k)` function likho (Python aur C me: `fewest_flips`) jo jawab lautaaye. Row me `200000` diye aur block me `100000` ho sakte hain, isliye har press ka har diya sach me flip karna bahut slow hai.

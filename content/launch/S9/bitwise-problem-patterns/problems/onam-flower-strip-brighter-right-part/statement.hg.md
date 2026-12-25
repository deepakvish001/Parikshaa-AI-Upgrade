Onam ke liye Meera `n` phoolon ki tiles ki ek patti bichhati hai. Tile `i` ka ek **shade** `a[i]` hai. Patti ke kisi hisse ka shade uski tiles ke shades ka **bitwise XOR** hai.

Wo do tukdon wala hissa chunna chahti hai, jo paas paas hon: **baayan tukda** tiles `i` se `j - 1`, aur **daayan tukda** tiles `j` se `r`, jahan `1 ≤ i < j ≤ r ≤ n`. Yaani har tukde me kam se kam ek tile hai aur tukde ek doosre se sate hain.

**Wo choices `(i, j, r)` gino jinme daayein tukde ka shade baayein tukde ke shade se strictly bada hai.**

Function `countCuts(n, a)` likho (Python aur C me: `count_cuts`) jo ye ginti lautaye.

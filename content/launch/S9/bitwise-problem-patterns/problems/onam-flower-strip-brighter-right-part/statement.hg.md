**Wo choices `(i, j, r)`, jahan `1 ≤ i < j ≤ r ≤ n`, gino jinme daayein tukde ka shade baayein tukde ke shade se strictly bada hai.**

- Ek patti me `n` tiles hain. Tile `i` ka ek **shade** `a[i]` hai.
- Kisi tukde ka shade uski tiles ke shades ka **bitwise XOR** hai.
- **Baayan tukda** tiles `i` se `j - 1`, aur **daayan tukda** tiles `j` se `r`. Yaani har tukde me kam se kam ek tile hai aur tukde ek doosre se sate hain.

Function `countCuts(n, a)` likho (Python aur C me: `count_cuts`) jo ye ginti lautaye.

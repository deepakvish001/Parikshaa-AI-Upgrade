**`1` se `n` tak har atom `i` ke liye, jab `i` trap ho, experiment khatam hone tak ke expected hops batao, modulo `998244353`.**

Electron atoms `1` se `n` ki row me atom `s` se shuru karta hai. Atom `i` se wo `i + d` par hop karta hai, `-b` se `b` tak ke har `d` ke liye (`0` chhodkar), probability `w[i][d]` divided by atom `i` ke saare `2b` weights ka sum, pehle se independent.

- `i + d`, `1` se neeche ya `n` se upar ho to wo nikal gaya, experiment khatam.
- Trap par pahunchte hi wahin ruk jaata hai, experiment khatam. `s` hi trap ho to koi hop nahi.

Har `i` alag sawaal hai. Aakhri hop (bahar ya trap me) bhi gina jaata hai.

Expected value `X/Y` (lowest terms) ke liye `X · Y^(-1) mod 998244353` print karo, jahan `Y^(-1)`, `Y` ka inverse modulo `998244353` hai. Saare tests me ye hota hai.

`hopsWithTrap(n, b, s, w)` likho (Python aur C me: `hops_with_trap`) jo ye `n` numbers lautaye.

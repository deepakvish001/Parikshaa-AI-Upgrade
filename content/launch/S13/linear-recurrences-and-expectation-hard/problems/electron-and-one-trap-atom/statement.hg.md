Ek patla crystal `n` atoms ki row hai, number `1` se `n`. Ek electron atom `s` par baitha hai. Wo **hops** me chalta hai, aur ek hop uski jagah zyada se zyada `b` atoms badalta hai.

Atom `i` se wo jagah `i + d` par hop karta hai, `-b` se `b` tak ke har `d` ke liye, `0` ko chhodkar. Iski probability `w[i][d]` divided by atom `i` ke saare `2b` weights ka sum hai, pehle jo bhi hua ho. Agar jagah `i + d`, `1` se neeche ya `n` se upar hai, to electron crystal se nikal gaya aur experiment khatam.

Ab chemist ek atom ki jagah ek **trap** lagana chahti hai. Agar electron trap par pahunche, to wahin reh jaata hai aur experiment tab bhi khatam. Agar electron shuru me hi trap par baitha hai, to ek bhi hop nahi hota.

**`1` se `n` tak har atom `i` ke liye experiment khatam hone tak hops ki expected ginti batao, jab theek atom `i` trap ho, modulo `998244353`.** Har `i` ek alag sawaal hai. Crystal se bahar ya trap me jaane wala hop bhi gina jaata hai. Expected value lowest terms me ek fraction `X/Y` hai; `X · Y^(-1) mod 998244353` print karo, jahan `Y^(-1)`, `Y` ka inverse hai modulo `998244353`. Saare tests me ye inverse hota hai.

Function `hopsWithTrap(n, b, s, w)` likho (Python aur C me: `hops_with_trap`) jo ye `n` numbers lautaye.

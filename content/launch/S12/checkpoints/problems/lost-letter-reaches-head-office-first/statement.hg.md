`n` daak ghar ek line me hain, number `1` se `n`. Ek chitthi ka pata galat hai, to daak ghar use idhar-udhar bhejte rehte hain. Daak ghar `i` use `p[i]` percent chance se daak ghar `i + 1` ko bhejta hai, warna daak ghar `i - 1` ko. Har baar bhejna independent hai.

Aapko `q` operations milte hain:

- `1 i x`: ab se `p[i]` ki value `x` hai;
- `2 l s r` jahan `l < s < r`: chitthi daak ghar `s` se shuru hoti hai. Wo daak ghar `l` ya daak ghar `r` tak pahunchne tak chalti hai aur wahin ruk jaati hai.

**Type 2 ke har operation ke liye batao ki chitthi ke daak ghar `l` se pehle daak ghar `r` pahunchne ka chance kya hai.**

Chance ek fraction `a/b` hai. `a · b⁻¹` modulo `998244353` print karo, jahan `b⁻¹` wo number hai jiske liye `b · b⁻¹ = 1` modulo `998244353`. Tests aise hain ki `b` is number se kabhi divide nahi hota.

Function `letterChances(p, ops)` likho (Python aur C me: `letter_chances`) jo type 2 ke har operation ke liye ek number lautaye.

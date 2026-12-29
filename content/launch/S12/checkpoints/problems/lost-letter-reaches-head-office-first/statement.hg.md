**Type 2 ke har operation ke liye batao ki office `s` se shuru hui chitthi ke office `l` se pehle office `r` pahunchne ka chance kya hai.**

- Ek line me `n` offices hain, number `1` se `n`.
- Office `i` chitthi ko `p[i]` percent chance se office `i + 1` ko bhejta hai, warna office `i - 1` ko. Har baar bhejna independent hai.

Tumhe `q` operations milte hain:

- `1 i x`: ab se `p[i]` ki value `x` hai;
- `2 l s r` jahan `l < s < r`: chitthi office `s` se shuru hoti hai aur office `l` ya office `r` tak pahunchne tak chalti hai, wahin ruk jaati hai.

Chance ek fraction `a/b` hai. `a · b⁻¹` modulo `998244353` lautao, jahan `b⁻¹` wo number hai jiske liye `b · b⁻¹ = 1` modulo `998244353`. Tests me `b` is number se kabhi divide nahi hota.

Function `letterChances(p, ops)` likho (Python aur C me: `letter_chances`) jo type 2 ke har operation ke liye ek number lautaye.

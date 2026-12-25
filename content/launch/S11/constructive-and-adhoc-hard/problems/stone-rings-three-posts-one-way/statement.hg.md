Ek architect ke model me teen khambe `A`, `B` aur `C` gole me khade hain, aur `n` alag size ke pathar ke chhalle hain. Chhalla `1` sabse chhota aur chhalla `n` sabse bada hai. Har chhalla kisi khambe par hai, aur har khambe par bada chhalla hamesha chhote ke neeche hota hai.

Ek **move** me wo kisi khambe ka sabse upar wala chhalla utha kar **gole ke agle khambe** par rakhti hai: `A` se `B`, `B` se `C`, ya `C` se `A`. Aur koi disha allowed nahi. Chhalla kabhi apne se chhote chhalle par nahi rakha ja sakta.

String `s` batati hai ki chhalle abhi kahan hain: `s_i` chhalle `i` ka khamba hai. String `t` batati hai ki use kahan chahiye.

**`s` ko `t` banane ke liye sabse kam kitni moves lagti hain?** Ginti bahut badi ho sakti hai, isliye use `1000000007` se modulo karke print karo. Ye hamesha mumkin hai.

Function `ringMoves(s, t)` likho (Python aur C me: `ring_moves`) jo ye remainder lautaye.

Annapurna Canteen Bhopal ke ek college ke andar chalti hai. Har din ke ant me Meena didi apne register me us din ki net rakam likhti hain: `a[1], a[2], ..., a[n]` rupaye. Zyadatar din profit hota hai, par kuch din ghaata hota hai aur rakam negative hoti hai: jis din fridge kharab hua, jis din muft prasad bata, lambi chhutti jab stock kharab ho gaya.

Bank canteen ko naye tandoor ke liye loan dega agar Meena didi ek **streak** dikha sakein: lagataar kuch din `l..r` (jahan `l ≤ r`) jinka total `a[l] + a[l+1] + ... + a[r]` **kam se kam `k`** rupaye ho. Bank ko chhote streaks sabse achhe lagte hain, kyunki wo dikhate hain ki canteen jaldi kamati hai.

**Kam se kam `k` total wala sabse chhota streak dhoondho. Uski lambai aur uska pehla din print karo.** Agar kai streaks barabar chhote hon, to jo sabse pehle shuru hota hai wo print karo. Agar koi streak `k` tak nahi pahunchta, to `-1` print karo.

Register me `t` seasons (test cases) hain; har ek ka jawab alag se do. Function `shortestStreak(a, k)` likho (Python aur C me: `shortest_streak`) jo ek season ke liye lambai aur pehla din lautaye, din 1 se gine jaate hain.

Ghaate wale dinon ki wajah se ek lamba streak apne andar ke chhote streak se **kam** total wala ho sakta hai. Isliye daayen badhne aur baayen sikudne wali aam window yahan kaam nahi karti. Totals `10^10` tak ja sakte hain, isliye 64-bit integers lo.

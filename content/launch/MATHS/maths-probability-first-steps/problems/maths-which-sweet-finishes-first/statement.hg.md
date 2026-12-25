Diwali ke counter par ek tray me `a` kaju, `b` barfi aur `c` peda ke pieces hain. Bacche ek-ek karke aate hain. Har bacche ko tray me bache pieces me se ek random piece milta hai (har bacha piece barabar likely), aur wo wapas nahi rakha jaata. Ye tab tak chalta hai jab tak tray khali na ho jaaye.

Koi mithai **khatam** tab hoti hai jab uska aakhri piece le liya jaata hai.

**Har test case ke liye batao: kaju ke sabse pehle khatam hone ki probability, barfi ki, aur peda ki.**

Har probability modulo `M = 998244353` print karo: fraction `p/q` ko `p · q⁻¹ mod M` likho, jahan `q⁻¹` wo number hai jisse `q · q⁻¹ mod M = 1`. Yahan har denominator `M` se chhota hai, to ye hota hai.

Function `firstToFinish(a, b, c)` likho (Python aur C me: `first_to_finish`) jo teeno values lautaye.

Ek cave me `n` chambers hain. `i = 2, ..., n` ke liye ek passage chamber `i` ko chamber `p_i` se jodta hai, to chambers ek tree banate hain. Chamber `i` ko pehli baar dekhne ke `a_i` points hain.

Ek crew kisi chamber se `R` rassiyon ke saath shuru karti hai. Pehle wo ek **plan** banati hai: chambers ka ek connected set jisme start ho. Phir wo poora plan is tarah dekhti hai:

- Kisi chamber me wo plan ke agle chambers wale passages ek ke baad ek leti hai, jis kram me chahe. Jis passage se wo aayi hai wo inme nahi gina jaata.
- Ek passage ke paar ka sab kuch poora karke wapas aati hai, tabhi agla leti hai. Aakhri wale ke baad wapas aana zaroori nahi, jab tak koi pehle wala junction uska intezaar na kar raha ho.
- Jab wo ek passage me jaati hai aur is chamber ka plan wala koi aur passage abhi baaki hai, to use chamber me **ek rassi** baandh kar chhodni padti hai. Wapas aane par wo rassi phir le leti hai. Aakhri passage me jaate waqt kuch baaki nahi hota, to wahan koi rassi nahi rehti.

Jo rassi chhodni hai wo crew ke paas hamesha honi chahiye.

**Har chamber ko start maan kar, us plan ki sabse badi total worth nikalo jise crew `R` rassiyon se dekh sakti hai.**

Function `bestPlans(n, R, up, worth)` likho (Python aur C me: `best_plans`) jo `n` jawab lautaye.

Har chamber ko start maan kar us plan ki sabse badi total worth nikalo jise crew `R` rassiyon se dekh sake.

- `n` chambers hain. `i = 2, ..., n` ke liye ek passage chamber `i` ko chamber `p_i` se jodta hai, to wo ek tree banate hain.
- Chamber `i` ko pehli baar dekhne ke `a_i` points hain.
- **Plan** chambers ka ek connected set hai jisme start ho.

Crew poora plan is tarah dekhti hai:

- Kisi chamber me wo plan ke agle chambers wale passages ek ke baad ek leti hai, kisi bhi kram me. Jis passage se aayi thi wo inme nahi gina jaata.
- Ek passage ke paar ka sab kuch poora karke wapas aati hai, tabhi agla leti hai. Aakhri wale ke baad wapas aana zaroori nahi, jab tak koi pehle wala junction uska intezaar na kar raha ho.
- Kisi passage me jaate waqt agar is chamber ka koi aur plan wala passage baaki hai, to use chamber me **ek rassi** baandh kar chhodni padti hai. Wapas aane par rassi le leti hai. Aakhri passage me jaate waqt koi rassi nahi rehti.

Jo rassi chhodni hai wo crew ke paas hamesha honi chahiye.

**Har start ki sabse badi worth lautao.**

`bestPlans(n, R, up, worth)` likho (Python aur C me: `best_plans`) jo `n` jawab lautaye.

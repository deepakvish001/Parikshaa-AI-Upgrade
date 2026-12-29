Ek stove par kaunse orders, kis kram me pakao ki sabse zyada paisa mile.

- Minute `0` par `n` orders hain. **Ek hi stove** `T` minute chalta hai, ek baar me ek order.
- Order `i` ko `t[i]` minute chahiye aur wo `v[i]` rupaye ka hai.
- **Minute `f` par ready** ho to canteen ko `v[i] - d[i] * f` milte hain. Negative bhi ho sakta hai.
- Koi bhi orders kisi bhi kram me lo, baaki chhodo. Chhoda order kuch nahi deta.
- Har pakaya order minute `T` tak ready ho.
- **Ek pehle se pack tiffin** **zyada se zyada ek order** serve karta hai: wo minute `0` par ready, stove time nahi, poora `v[i]`.

**Sabse zyada total paisa lautao.**

Function `mostMoney(v, d, t, T)` likho (Python aur C me: `most_money`) jo ye total lautaye.

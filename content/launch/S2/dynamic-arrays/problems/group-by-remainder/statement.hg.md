Aaj sports day hai, aur Sunita ma'am ko relay ke liye `n` students ko `k` teams me baantna hai. Unhe aisa niyam chahiye jisme maidan par sochna na pade, isliye wo jersey numbers ka use karti hain.

Jersey number `x` wala student **team `x % k`** me jaata hai: `x` ko `k` se bhaag dene par bacha remainder. To teams `0, 1, ..., k - 1` numbered hain. Team ke andar students usi kram me khade hote hain jis kram me aaye.

**Har team me kaun hai?**

Function `groupByRemainder(v, k)` likho. Ise aane ke kram me jersey numbers aur `k` milte hain. Ye **`k` nayi lists** lautata hai: list `r` me team `r` ke jersey numbers hain, aane ke kram me.

Har team ki ek line print karo, team 0 se team `k - 1` tak: team number, ek colon, aur phir uske jersey numbers.

- Jersey numbers 0 ya usse zyada hain, isliye `x % k` hamesha 0 aur `k - 1` ke beech hota hai.
- **Har team ki line hoti hai**, khaali team ki bhi. Khaali team `r`, `r: -` print karti hai.

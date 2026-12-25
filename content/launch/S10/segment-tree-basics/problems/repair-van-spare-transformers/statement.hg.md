Ek town me ek road par `n` transformers hain, aur transformer `i` par `a[i]` load hai. Naye spare transformer ka load `0` se shuru hota hai.

Tumhe `q` events kram se milte hain:

- `1 i y`: transformer `i` ka load `y` ho jaata hai.
- `2 l r x k`: ek van `k` spares lekar transformer `l` se `r` tak jaati hai. Jab bhi wo aisa transformer paati hai jiska load `x` se **strictly zyada** hai aur uske paas spare bacha hai, wo use badal deti hai, aur us jagah ka load `0` ho jaata hai.

Badlaav aage ke saare events ke liye rehte hain. **Har trip ke liye print karo ki kitne transformers badle gaye aur badalne se pehle un par kul kitna load tha.**

Function `vanVisits(load, events)` likho (Python aur C me: `van_visits`) jo har trip ke liye ek pair (count, total) lautaye.

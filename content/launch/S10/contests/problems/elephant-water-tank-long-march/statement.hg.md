Ek haathi `n` stations se kram me guzarta hai. Uske sharir me zyada se zyada `C` litre paani reh sakta hai. Station `i` ki ek value `a[i]` hai: wahan pahunchne par haathi ka paani `a[i]` se badalta hai. Positive value paani ka talaab hai (`C` se upar ka paani bekaar jaata hai), aur negative value sukha raasta hai jo paani kharch karta hai.

Haathi us station par **gir jaata hai** jahan uska paani **0 se kam** ho jaaye. Theek 0 abhi bhi chalega.

Tumhe `q` operations kram me milte hain:

- `1 i v`: station `i` ki value `v` ho jaati hai.
- `2 l w`: ek safar station `l` se thik pehle `w` litre ke saath shuru hota hai aur `l, l + 1, ..., n` chalta hai. **Wo pehla station kaunsa hai jahan haathi girta hai, ya `-1` agar wo station `n` paar kar jaata hai?** Safar aage ke operations ke liye kuch nahi badalta.

Function `longMarch(C, a, ops)` likho (Python aur C me: `long_march`) jo type 2 operations ke jawab kram me lautaye.

Station values badalti rehti hain; nikaalo ki safar me paani pehli baar kahan khatam hota hai.

- `n` stations kram me hain. Haathi me zyada se zyada `C` litre paani aata hai. Station `i` par pahunchne se paani `a[i]` se badalta hai.
- Positive value paani badhati hai (`C` se upar ka bekaar). Negative value paani kharch karti hai.
- Haathi us station par **gir jaata hai** jahan paani **0 se kam** ho jaaye. Theek 0 chalega.

Tumhe `q` operations kram me milte hain:

- `1 i v`: station `i` ki value `v` ho jaati hai.
- `2 l w`: safar station `l` se thik pehle `w` litre ke saath shuru hota hai aur `l, l + 1, ..., n` chalta hai. **Pehla station kaunsa hai jahan haathi girta hai, ya `-1` agar wo station `n` paar kar jaata hai?** Safar aage ke operations ke liye kuch nahi badalta.

Function `longMarch(C, a, ops)` likho (Python aur C me: `long_march`) jo type 2 wale operations ke jawab kram me lautaye.

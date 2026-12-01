S4 `sliding-window-variable` me tumne window se stretches dhoondhe the: right par badhao, aur jab total zyada ho to left se chhota karo. Ye sirf isliye chalta hai kyunki har value 0 ya zyada thi. Tab lamba window kabhi chhota total nahi deta, to "zyada" ka matlab hai "chhota karo".

Negative values ke saath ye toot jaata hai. Nagpur ki ek chai ki tapri apna roz ka profit likhti hai, sau rupaye me: `5 -2 3 -3 2 4 -1 -3 3`. Ghaate ka din negative hai. **Kitne stretches ka total profit theek 5 hai?**

Window din 1 par 5 padhta hai, use ginta hai, phir -2 aur 3 jodkar 6 tak pahunchta hai. Ab wo chhota hota hai aur din 1 ko chhod deta hai. Par din 1 se din 5 tak ka stretch bhi 5 deta hai: `5 - 2 + 3 - 3 + 2`. Window ne din 1 ko bahut jaldi phenk diya, kyunki baad ka ghaata total ko wapas neeche la sakta tha. Window 1 stretch ginta hai. Sahi jawab 7 hai.

Prefix sum ko sign se fark nahi padta. Maan lo `pre[r]` din 1 se r tak ka total hai, aur `pre[0] = 0`. Din l se r ka total `pre[r] - pre[l-1]` hai, kisi bhi values ke liye. To:

- stretch l..r ka total k hai
- theek tab jab `pre[r] - pre[l-1] = k`
- theek tab jab `pre[l-1] = pre[r] - k`.

To din r par hum l ko nahi dhoondhte. Hum poochhte hain: **kitne pichhle prefixes `pre[r] - k` ke barabar hain?** Prefix se ginti wala hash map iska jawab turant deta hai.

| din r | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|
| profit | 5 | -2 | 3 | -3 | 2 | 4 | -1 | -3 | 3 |
| `pre[r]` | 5 | 3 | 6 | 3 | 5 | 9 | 8 | 5 | 8 |

Prefix upar-neeche jaata hai. Ye theek hai: hum sirf barabar values milaate hain. Jaise, `pre[9] = 8` aur `pre[9] - 5 = 3`, jo din 2 aur 4 par aaya tha. To stretches 3..9 aur 5..9 dono ka total 5 hai.

> **Note:** Jab saari values 0 ya zyada hon, tab window hi behtar tool hai: O(1) memory aur koi hashing nahi. Prefix + map tab lo jab values negative ho sakti hain, ya jab shart "theek k" ho aur ginti chahiye.

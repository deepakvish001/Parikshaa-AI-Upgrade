Har request ke liye wo pole nikaalo jahan `u` se `v` ki taraf bheja load ruk jaata hai.

`n` poles ek tree me jude hain. Pole `1` substation par hai. Har doosre pole `i` ki ek line pole `parent[i]` tak hai, jo zyada se zyada `rating[i]` units le sakti hai.

`w` units ka load ekmatr raaste par ek-ek line paar karta hai. Wo **`w` se kam rating wali pehli line se pehle ruk jaata hai**. `w` ke barabar rating wali line use le jaati hai.

**Rukne wala pole lautao.** Saari lines paar kar le to wo `v` hai. Requests alag-alag hain.

Function `stopPole(n, parent, rating, requests)` likho (Python aur C me: `stop_pole`) jo har request ka ek pole lautaye.

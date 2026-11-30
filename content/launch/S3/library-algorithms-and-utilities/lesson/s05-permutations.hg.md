`next_permutation(b, e)` range ko dictionary order me **agle bade kram** me badalta hai aur `true` lautata hai. Sabse bade kram, jaise 3 2 1, se ye sabse chhote, 1 2 3, par wapas jaata hai aur `false` lautata hai. `prev_permutation` ulti disha me chalta hai.

Har kram dekhne ke liye **pehle sort karo**, phir `do ... while` loop chalao, taaki sorted kram khud na chhoote. Sort ke bina, 2 1 3 se shuru karke 6 me se sirf 4 kram milte hain.

Agla kram 4 kadam se aata hai:

1. Daayen se **pivot** dhoondho: aakhri i jahan a[i] < a[i + 1]. Uske baad ka suffix gir raha hai.
2. Pivot nahi mila matlab poori range gir rahi hai: use ulta karo aur `false` lautao.
3. Daayen se pehla a[j] > a[i] dhoondho aur dono ko swap karo.
4. i ke baad ka suffix ulta karo, taaki wo badhe aur jitna ho sake utna chhota ho.

1 call worst case me O(n) hai, to saare kram O(n · n!) ke hain:

| n | n! |
|---|---|
| 8 | 40320 |
| 10 | 3628800 |
| 12 | 479001600 |

n ≤ 8 surakshit hai, n = 10 har kram par lagbhag n kadam ke saath theek hai, n = 12 lagbhag hamesha bahut dheema hai. Barabar values dohrayi nahi jaatin: 1 2 2 ke 3 kram hain, 6 nahi.

Java me `next_permutation` **nahi** hai. 4 kadam lagbhag 10 lines me khud likho, usi contract ke saath: aakhri kram ke baad `false`, aur array phir se sorted.

**Hal kiya udaharan 3: 3 1 2 ke saare kram.** Program saare 6 kram dikhata hai, phir jaal check karta hai aur 3 factorials print karta hai.

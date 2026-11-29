Division ko ulta karo aur competitive programming ki sabse kaam ki table mil jaati hai. Constraints se n padho, uski row dhoondho, aur pata chal jaata hai ki sabse dheemi kaunsi complexity lagbhag 1 second me phir bhi pass hogi.

| Agar n itna tak hai | Nishana | Aam idea |
|---|---|---|
| 10 se 11 | O(n!) | har kram aazmao |
| 20 se 25 | O(2^n) ya O(2^n · n) | har subset aazmao, bitmask DP |
| 500 | O(n³) | 3 nested loops |
| 5000 | O(n²) | har pair check karo, 2D DP table |
| 10^5 se 10^6 | O(n log n) | sorting, binary search, tree structure |
| 10^7 se 10^8 | O(n) | 1 pass, prefix sums, 2 pointers |
| 10^18 | O(log n) ya O(1) | formula, aadha karna, fast power |

**Hal kiya udaharan 2** theek kinaare nikalta hai: sabse bada n jiske liye har class 10^8 ke andar rehti hai. Ye hain n! ke liye 11, 2^n ke liye 26, 2^n · n ke liye 22, n³ ke liye 464, n² ke liye 10000, n log n ke liye lagbhag 4.3 · 10^6, aur n ke liye 10^8. Table jaan-boojh kar thodi neeche hai. Asli code har step me 1 se zyada operation karta hai, aur sorting ya tree ka constant bada hota hai, to table uske liye jagah chhodti hai.

**Limit ek ishaara bhi hai.** Setters n aisa chunte hain ki achhe aur bure solutions alag ho jaayein. Agar n ≤ 2 · 10^5, to setter O(n²) ko rokna aur O(n log n) ko aane dena chahta hai. Agar n ≤ 18, to exponential solution ki ummeed hai. Linear jawab wali problem me koi n ≤ 18 nahi deta.

**Test cases par n ka jod.** Kai problems me t test cases hote hain aur ek line hoti hai jaise "saare test cases ka n ka jod 2 · 10^5 se zyada nahi". Tab apna kaam us jod par gino, har test par alag nahi. O(n log n) solution ka kul kharch lagbhag 2 · 10^5 · 18 hai, t kuch bhi ho. Par un kharchon par nazar rakho jo n par nirbhar nahi karte. Agar har test me 2 · 10^5 size ka poora array saaf karte ho aur t = 10^4 hai, to akele wahi 2 · 10^9 steps hain. Hal kiya udaharan 4 yahi dikhata hai.

**Memory limit bhi padho.** Aam limit 256 MB hoti hai. Ek `int` 4 bytes leta hai aur ek `long long` 8.

| Data | Memory |
|---|---|
| 10^6 `int` | 4 MB |
| 10^7 `int` | 40 MB |
| 10^7 `long long` | 80 MB |
| 5000 × 5000 `int` | 100 MB |
| 10^4 × 10^4 `int` | 400 MB, bahut zyada |

To limits saath me kaam karti hain. n = 10^4 par O(n²) time chalega, jo 10^8 steps hai, par n × n table nahi. Tab aisa idea chahiye jo sirf O(n) memory rakhe, jaise DP ki sirf aakhri row.

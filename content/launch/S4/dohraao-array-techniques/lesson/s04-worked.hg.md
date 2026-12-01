**Hal kiya udaharan 2: kabaddi coach.** Rohtak ka ek club har match ko `W`, `L` ya `D` likhta hai. Coach ko matches ka wo run chahiye jisme "jeet minus haar" sabse zyada ho.

Clues hain "matches ka run", yaani lagaatar, aur "sabse zyada", yaani sabse accha total. Par yahan numbers nahi, letters hain. Unhe badlo: `W` +1 hai, `L` -1 hai, `D` 0 hai. Ab values negative ho sakti hain, aur yahi Kadane ka clue hai. Window yahan nahi chalegi: haar ke lambe run ke baad bhi jeet aa sakti hai.

Brute force har shuruaat aur har ant try karta hai: O(n²). Kadane `cur` rakhta hai, yahan khatam hone wale run ka sabse accha total. Agar `cur` 0 se neeche gaya, to agla match naya run shuru karta hai. Ye O(n) hai.

Output ki aakhri 2 lines dekho. `DDLD` 0 deta hai, ek akele draw se. `LLL` -1 deta hai, kyunki run me kam se kam 1 match chahiye. `best` ko 0 se shuru karne par `LLL` ke liye 0 print hota, jo galat hai. `best` ko `a[0]` se shuru karo.

**Hal kiya udaharan 3: rickshaw ki seats.** Lucknow ke school trip par bachchon ke wazan sorted hain. Ek seat par 2 bachche baith sakte hain agar unka total zyada se zyada X kg ho. **Kitne pairs fit hote hain?**

Clues hain "sorted" aur "sum wale pairs". Brute force saare n(n − 1)/2 pairs jaanchta hai: O(n²). Two pointers me `l` ko sabse halke aur `r` ko sabse bhaari bachche par rakho.

- Agar `a[l] + a[r] <= X`, to `a[l]` `l` aur `r` ke beech ke har bachche ke saath bhi fit hai, kyunki wo `a[r]` se halke hain. Ye ek saath `r - l` pairs hain. Phir `l++`.
- Warna `a[r]` bache hue sabse halke bachche ke saath bhi bhaari hai. Phir `r--`.

Har kadam 1 pointer hilaata hai, to loop zyada se zyada n − 1 baar chalta hai. Program input se 5 tests padhta hai aur har ek ko brute force se jaanchta hai. Phir 20 kg ke 10^5 bachchon ki class ginta hai, X = 40 ke saath: 4999950000 pairs. Ye 2^31 se zyada hai, to `cnt` C++ me `long long` aur Java me `long` hona chahiye.

**Dry run.** Ye test 1 kadam-kadam hai: 7 wazan, X = 60.

| kadam | l | r | a[l] + a[r] | chaal | cnt |
|---|---|---|---|---|---|
| 1 | 0 | 6 | 18 + 47 = 65 | r-- | 0 |
| 2 | 0 | 5 | 18 + 40 = 58 | cnt += 5, l++ | 5 |
| 3 | 1 | 5 | 22 + 40 = 62 | r-- | 5 |
| 4 | 1 | 4 | 22 + 34 = 56 | cnt += 3, l++ | 8 |
| 5 | 2 | 4 | 25 + 34 = 59 | cnt += 2, l++ | 10 |
| 6 | 3 | 4 | 31 + 34 = 65 | r-- | 10 |

Kadam 6 ke baad `l = r = 3`, aur loop 10 pairs ke saath khatam hota hai. Brute force 21 pairs jaanchta hai. Two pointers ne 6 checks kiye. Player me `cnt` column dhak do aur play dabaane se pehle khud nikaalo.

Counting sort ko chhoti range chahiye. Radix sort bade numbers sort karne ke liye ise kai baar use karta hai.

**Radix sort, aakhri digit pehle.** Numbers ko unki aakhri digit se stable counting sort (keys 0 se 9) se sort karo. Phir tens digit se, phir se stable tareeke se. Phir hundreds digit se. Sabse upar wali digit ke pass ke baad list sorted hai. Ye isliye chalta hai kyunki har pass stable hai: jab 2 numbers ki tens digit same ho, to wo wahi order rakhte hain jo units pass ne unhe diya tha.

| pass | key | pass ke baad list |
|---|---|---|
| shuru | koi nahi | 329 57 614 208 53 701 436 |
| 1 | units | 701 53 614 436 57 208 329 |
| 2 | tens | 701 208 614 329 436 53 57 |
| 3 | hundreds | 53 57 208 329 436 614 701 |

Pass 2 me 53 aur 57 dekho. Dono ki tens digit 5 hai, aur 53 aage rehta hai kyunki pass 1 ne use wahan rakha tha. Base 10 me d digits ke saath kharch O(d · (n + 10)) hai. 10^9 tak ki values ke liye tum base 2^16 = 65536 aur 2 passes use kar sakte ho: lagbhag 2 · (n + 65536) steps. Radix sort bahut saare integers ke liye tez hai, par negative numbers ke saath dhyaan chahiye, aur contest me library sort lagbhag hamesha kaafi hai.

**Bucket sort.** Range ko n barabar buckets me baanto, har value ko uske bucket me daalo, har bucket sort karo (wo chhote hain), aur unhe jod do. Agar values barabar faili hon, to har bucket me lagbhag 1 value hoti hai, aur poora sort average me O(n) hai. Agar sab 1 bucket me gir jaayein, to ye utna hi dheema hai jitna andar use hua sort.

**Sabse bade gap ke liye pigeonhole idea.** Sawaal: n values di hain; sorted order me padosiyon ke beech sabse bada gap kya hai? Sorting O(n log n) deti hai, par ek O(n) tareeka hai.

1. mn aur mx sabse chhoti aur sabse badi value hain. Agar mx = mn, to jawab 0 hai.
2. n - 1 gaps ka jod theek mx - mn hai, to sabse bada gap kam se kam unka average hai, (mx - mn) / (n - 1). Yahi **pigeonhole** idea hai: saare gaps apne average se neeche nahi ho sakte.
3. Width b = max(1, (mx - mn) / (n - 1)) ke buckets banao, integer division se, taaki b average se zyada na ho. Value v bucket (v - mn) / b me jaati hai. Har bucket ki sirf sabse chhoti aur sabse badi value rakho.
4. Ek hi bucket ki 2 values me zyada se zyada b - 1 ka antar hai, jo sabse bade gap se kam hai. To sabse bada gap kabhi bucket ke andar nahi hota. Wo 1 non-empty bucket ki sabse badi value aur agle non-empty bucket ki sabse chhoti value ke beech hota hai. Buckets par ek baar chalo.

Ek udaharan: `3 41 17 9 30`, yaani n = 5. mn = 3, mx = 41, average gap 38 / 4 = 9.5 hai, aur b = 9. Bucket 0 me 3 aur 9 hain, bucket 1 me 17, bucket 2 khaali hai, bucket 3 me 30, aur bucket 4 me 41. Buckets ke beech gaps 17 - 9 = 8, 30 - 17 = 13 aur 41 - 30 = 11 hain, to jawab 13 hai. Sorted list `3 9 17 30 41` hai jiske gaps 6, 8, 13 aur 11 hain: wahi 13. Bucket 0 ke andar wale gap 6 ki kabhi zaroorat nahi padi.

> **Note:** (mx - mn) / b + 1 buckets hain, jo lagbhag n hai. Har value ek baar chhui jaati hai aur har bucket ek baar, to ye tareeka O(n) time aur O(n) memory leta hai.

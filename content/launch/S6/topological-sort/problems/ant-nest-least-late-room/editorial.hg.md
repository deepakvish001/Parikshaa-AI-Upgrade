## Samasya

**Ek team ke liye kamron ka order aisa rakho ki sabse late kamra kam se kam late ho.**

```text
Input       Output
4 1         2
2 2 3 1
10 2 6 20
1 2
```

Total time 8 hai. Kamre 1, 2, 3, 4 ghante 2, 4, 7 aur 8 par khatam hote hain. Kamra 2 2 ghante aur kamra 3 sirf 1 ghanta late, to worst 2 hai.

## Samasya samjho

- Ek baar me ek hi kamra khudta hai, isliye aakhri kamra hamesha saare times ke jod par khatam hota hai.
- Rule `u v` wale kamron me `v`, `u` se pehle nahi aa sakta.
- Sirf sabse badi lateness ginni hai, unka jod nahi.

> **Note:** Aage se sabse pehli deadline chunna fail ho sakta hai, kyunki urgent kamra kisi relaxed kamre ke peeche band ho sakta hai.

## Hal tak pahuncho

### Example 1: relaxed ke peeche urgent kamra

Kamra 1 (1 ghanta, due 100), kamra 2 (1 ghanta, due 1) rule `1 2` ke saath, aur kamra 3 (5 ghante, due 6) lo. Aage se kamra 3 urgent lagta hai aur pehle jaata hai, jisse kamra 2 6 ghante late hota hai. 1, 2, 3 khodne se lateness 1 aati hai.

**Kyun ye example?** Kamra 1 ki deadline late hai par use jaldi karna padta hai kyunki kamra 2 uske peeche intezaar karta hai.

### Brute force

Kamron ke sets ki table se saare allowed orders aazmao. Ye sirf lagbhag 20 kamron tak chalta hai.

### Optimal

Koi na koi kamra total time par khatam hoga. Wo koi bhi ho sakta hai jiska koi intezaar nahi karta, aur sabse badi deadline wala sabse achha hai: use aakhir me swap karne se worst lateness kabhi nahi badhti. Use rakho, uska time ghatao, usse pehle wale kamron ko free karo, aur max-heap se dohrao. Saare kamre na lagein to circle hai.

## Code likho

Input padho, `smallestLateness` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ant-nest-least-late-room-run]]

Time complexity O((n + m) log n) hai aur extra space O(n + m) hai.

Aam galti: aage se sabse pehli deadline wala pehle lena.

**Jab shuruaat mushkil ho, poochho aakhir me kaun hona chahiye.**

## Samasya

**Kuch videos offline rakho aur naye ko jagah chahiye to sabse kam use wala hatao.**

```text
Input    Output
2 6      -1
D 1 10   -1
D 2 20   10
R 1      2
D 3 30   -1
R 2      30
R 3
```

`resume(1)` ke baad video 1 ke 2 uses hain aur video 2 ka 1, to video 3 video 2 ko hataata hai. Phir 2 maangne par -1.

## Samasya samjho

- `download` ya safal `resume` ek use hai.
- Barabar ginti me sabse purana aakhri use wala hatta hai.
- Hataaya gaya video apni ginti kho deta hai.

> **Note:** Uses ginne me har video par thodi extra memory lagti hai, par isse aksar dekha jaane wala video naye videos ki baadh me bach jaata hai.

## Hal tak pahuncho

### Example 1: do slots aur ek favourite

2 slots me 4, phir 8 download karo, phir 4 dobara. Ab 4 ke 2 uses hain. 9 download karne par 8 hatta hai. Phir 3 download karne par 9 hatta hai jiska 1 use hai, 4 nahi.

**Kyun ye example?** Naya video 9 purane 4 se pehle jaata hai, isse dikhta hai ki ginti umar se pehle aati hai.

### Brute force

Har video ki ginti aur aakhri use time rakho aur hataate waqt sab dekho. 25000 slots aur 25000 removals par ye karodon steps hain.

### Optimal

Har use count ka ek group rakho, andar aakhri use ke kram me. Use video ko group c se nikaal kar group c + 1 ke end me daalta hai. Hataane ke liye sabse chhote group ka pehla lo. Sabse chhoti ginti do hi tarah badalti hai: uska group use se khaali ho to ek badhti hai, aur naya video aaye to 1 ho jaati hai.

## Code likho

Ek `OfflineShelf` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:offline-videos-least-watched-run]]

Time complexity O(q) hai aur extra space O(slots) hai.

Aam galti: naye video par sabse chhoti ginti ko 1 karna bhoolna, ya dobara download ko use na ginna.

**Ginti ke buckets, har bucket me time ka kram, aur sabse neeche wale bucket ke liye ek number.**

## Samasya

**Kam se kam carries me har trunk ko uske maalik ke bed ke neeche rakho.**

```text
Input         Output
6             5
2 1 0 5 6 0
```

Beds 1 aur 2 ke trunk ek doosre ke hain: ek gola. Beds 4, 5, 6 ek raasta banate hain jo khaali bed 6 par khatam hota hai. 4 galat trunk plus 1 gola, 5 carries.

## Samasya samjho

- `t_i = i` matlab wo trunk ghar par hai, kabhi nahi hilta.
- Galat trunk ko kam se kam ek baar uthana padta hai.
- Galat trunkon ke gole me shuru karne ko koi khaali bed nahi hota.

> **Note:** Ek khaali bed hamesha hai, aur gola poora hone ke baad wo phir khaali ho jaata hai, to agle gole ke kaam aata hai.

## Hal tak pahuncho

### Example 1: do ka ek gola aur ek khula raasta

5 beds par 0 3 2 0 4. Beds 2 aur 3 ke trunk gola banate hain. Bed 5 par student 4 ka trunk hai, jiska bed khaali hai. Galat trunk 3, gole 1, to 4 carries.

**Kyun ye example?** Isse dikhta hai ki extra carry sirf gole ko lagta hai.

### Brute force

Har arrangement step by step dhoondo. Ye sirf kuch hi beds ke liye chalta hai.

### Optimal

Har galat trunk se uske maalik ke bed par jao aur wahan wale trunk se aage badho. Paar kiye beds mark karo. Agar walk apne start par laut aaye to gola hai: 1 jodo. Ye sab galat trunkon ki ginti me jodo.

## Code likho

Input padho, `fewestCarries` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:hostel-trunks-wrong-beds-carri-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: extra carry sirf ek baar jodna, ya khule raaston ke liye bhi jodna.

**Har band gole ko uske size se ek move zyada lagta hai.**

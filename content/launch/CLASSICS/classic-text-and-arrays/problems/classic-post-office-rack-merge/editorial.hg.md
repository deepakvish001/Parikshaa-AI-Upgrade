## Samasya

**Sorted bundle ko sorted rack me merge karo, jiske end par khaali slots hain.**

```text
Input    Output
3 3      1 2 5 6 9 10
2 5 9
1 6 10
```

Chhah numbers 2, 5, 9, 1, 6 aur 10 sorted order me 1, 2, 5, 6, 9 aur 10 hain.

## Samasya samjho

- Rack array me saare `m + n` parcels ki jagah hai.
- Shuru me sirf pehli `m` values asli parcels hain.
- Jawab rack array me hi hona chahiye.

> **Note:** Khaali slots end par hain, to likhna wahin se shuru karna safe hai.

## Hal tak pahuncho

### Example 1: rack par do parcels aur do aa rahe

Rack 3, 8 lo jisme do slots khaali hain, aur bundle 1, 5. Aakhri slot me 8, usse pehle 5, phir 3, aur end me 1. Rack banta hai 1, 3, 5, 8.

**Kyun ye example?** Dono lists ke numbers baari baari aate hain, to dono ungliyan chalti hain.

### Brute force

Bundle ko khaali slots me copy karo aur poora rack sort karo. Chalta hai, par ye bhool jaata hai ki dono lists pehle se sorted hain, aur O((m + n) log(m + n)) lagta hai.

### Optimal

Sabse bada parcel dono me se kisi list ke end par hai, aur wo aakhri slot me jaata hai. Har list par ek index aur slot par ek index rakho, aur hamesha badi value rakho. Jab tak bundle me parcels hain, slot index rack index se aage rehta hai, to kuch unread nahi mitta. Bundle khatam hote hi rack ka baaki hissa apni jagah par hai. Ye O(m + n) time aur O(1) extra memory leta hai.

## Code likho

Input padho, `mergeBundles` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-post-office-rack-merge-run]]

Time complexity O(m + n) hai aur extra space O(1) hai.

Aam galti: rack ke parcels khatam hote hi ruk jaana aur bundle ke chhote parcels peeche chhod dena.

**Khaali jagah end par ho to end se bharo.**

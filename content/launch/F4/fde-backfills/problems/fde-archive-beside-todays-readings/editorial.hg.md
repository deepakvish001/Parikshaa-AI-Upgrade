## Samasya

**Archive se table bharo jab do aur programs usi mein likh rahe hain, aur live reading ko kabhi mat dhako.**

```text
Input
1
{"rows": [{"meter": "RJ-1", "day": "2025-05-15", "kwh": 640, "by": "live"}, {"meter": "RJ-2", "day": "2025-05-15", "kwh": 300, "by": "estimate"}], "archive": [{"meter": "RJ-1", "day": "2025-05-15", "kwh": 604}, {"meter": "RJ-2", "day": "2025-05-15", "kwh": 287}, {"meter": "RJ-3", "day": "2025-05-15", "kwh": 91}], "beside": []}

Output
{"left": [["RJ-1", "2025-05-15"]], "puts": 2, "table": [["RJ-1", "2025-05-15", 640, "live"], ["RJ-2", "2025-05-15", 287, "archive"], ["RJ-3", "2025-05-15", 91, "archive"]]}
```

Sample 1 mein koi beech mein nahi aata. Ek row live hai aur chhod di jaati hai, ek andaaza badalta hai, ek khaali row bharti hai.

## Samasya samjho

- `rev` batata hai ki tumhara faisla row ki kis haalat par bana tha.
- Mana hua `put` batata hai ki haalat badli, ye nahi ki kisne badli.
- `puts` dikhata hai ki tumne phir se dekha, zabardasti nahi likha.

> **Note:** Iske liye live sync mein kuch nahi badalna padta, isliye ise customer ke yahan bhi jod sakte ho.

## Hal tak pahuncho

### Example 1: ek row aur do mehmaan

Archive RJ-9 ke liye 80 kehta hai aur row hai nahi. Tum dekhte ho, aur estimate program 75 likh deta hai. rev 0 wala put mana. Phir dekhte ho: andaaza, rev 1. Ab smart meter 82 bhejta hai. rev 1 wala put mana. Phir dekhte ho: live. Row chhod kar note kar lete ho.

**Kyun ye example?** Ek hi row mein sahi faisla "bharo" se "badlo" aur phir "chhodo" ho jaata hai.

### Brute force

Saare writes pehle se pata hon to har look ko milne wali haalatein likh kar row ka ant nikaal sakte hain. Tumhare job ko wo pata nahi hote, isliye use kisi bhi pal faisla kar paana chahiye.

### Optimal

Har archive row ke liye dohrao: dekho; live hai to note karo aur ruko; warna isi look ke rev ke saath put karo, aur maan liya jaaye to ruko. Har mana matlab kisi aur ne likha, isliye unke rukne par loop bhi rukta hai.

## Code likho

Input padho, `fill` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(a + b) per case hai aur extra space O(1) besides the answer hai.

Aam galti: Saari rows ek baar padhna, faisla karna, aur phir ek ghante tak likhte rehna. Dekhne aur likhne ke beech sudhaar aata hai, aur archive use dhak deta hai.

**Jo dekha us par faisla karo, aur tabhi likho jab wo ab bhi waisa hi ho.**

## Samasya

**Label `s` wali kitaab se `d` jagah door wala label batao.**

```text
Input    Output
1        CB
3 BC 2
```

`k = 3` me `B` ki value 2 aur `C` ki 3 hai, to `BC` `2 × 3 + 3 = 9` hai. 2 jodne par 11. Phir `11 − 1 = 10` se remainder 1 aata hai, yaani `B`, aur `10 // 3 = 3`. Aage `3 − 1 = 2` yaani `C`. Label `CB` hai.

## Samasya samjho

- `k` batata hai ki library kitne letters use karti hai.
- `s` shuru wala label hai, aur `d` kitna chalna hai.
- Pehli kitaab `A` hai. Us se pehle kuch nahi.

> **Note:** `AA` aur `A` alag kitaabein hain. Isliye koi letter zero digit nahi ho sakta.

## Hal tak pahuncho

### Example 1: do letters se teen letters me jaana

`k = 2` lo. Line `A, B, AA, AB, BA, BB, AAA` hai. Label `BB` `2 × 2 + 2 = 6` hai. Ek jagah aage 7 hai. Ab `6` se remainder 0, yaani `A`, aur 3 bachta hai. Phir `2` se remainder 0, yaani `A`, aur 1 bachta hai. Phir `0` se `A`. Jawab `AAA` hai.

**Kyun ye example?** Yahan label ek letter lamba ho jaata hai, aur seedha base `k` yahin galat hota hai.

### Brute force

`s` se chhote saare label gino, apni length walon me `s` ki jagah jodo, `d` jodo, aur nayi length dhoondo. Ye sahi hai par isme fisalne wale hisse zyada hain.

### Optimal

Kitaab ki position ko `place` kaho. Label padhne se `place = place * k + value` milta hai, jahan letter ki value 1 se `k` tak hai. To chalna bas `place + d` hai. Likhne ke liye dekho ki har `place` jo kam se kam 1 hai, `k * m + r` hai jahan `r` 1 se `k` tak, aur sirf ek tarah se. Tab `r − 1` hai `(place − 1) % k`, aur `m` hai `(place − 1) // k`. `m` par dohraao jab tak wo 0 na ho jaye.

## Code likho

Input padho, `moveLabel` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-library-shelf-letter-lab-run]]

Time complexity O(L) per question, L is at most 50 hai aur extra space O(L) hai.

Aam galti: `A` ko zero maan kar seedha base `k` lagana, jisse `A`, `AA` aur `AAA` ek jaise ho jaate hain.

**Zero digit na ho, to har remainder se pehle 1 ghatao.**

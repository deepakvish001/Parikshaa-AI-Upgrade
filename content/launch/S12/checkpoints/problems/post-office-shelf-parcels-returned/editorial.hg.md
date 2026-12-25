## Samasya

**Ghanton ki ek range aur start ke liye, aakhri parcels aur lautaye parcels batao.**

```text
Input      Output
4 10 4     9 3
6 7 -4 3   3 0
2 1 4 0    3 0
2 3 4 1
1 2 -4
2 1 4 0
```

Shelf 10 aur ghante 6, 7, -4, 3 me shelf 6, phir 10 (3 wapas), phir 6, phir 9 hota hai.

## Samasya samjho

- Shelf kabhi 0 se neeche ya `c` se upar nahi jaata.
- Sirf jo parcels fit nahi hote wahi lautte hain; khaali shelf se postman kuch nahi le jaata.
- Type 2 request ghanton ko nahi badalti.

> **Note:** Sirf end value ek jaana-pehchaana clamped shift hai. Returns ke liye ek aur observation chahiye.

## Hal tak pahuncho

### Example 1: ek chhota shelf

`c = 3` aur ghante 2, 2, -4 lo. 0 se shelf 2, 3 (1 wapas), 0 hota hai. 2 se 3 (1 wapas), 3 (2 wapas), 0. To returns x = 0 se 1, x = 1 se 2 aur x = 2 se 3 hain: base 1, aur x = 0 ke baad badhta hai.

**Kyun ye example?** Isse dikhta hai ki har extra starting parcel par returns zyada se zyada ek badhte hain.

### Brute force

Har request ke liye ghante chalao. 50000 ghante aur 25000 requests par ye ek billion se zyada steps hai.

### Optimal

Start x aur x+1 compare karo. Jab tak koi deewar unhe na jode, wo ek ke farak par rehte hain: upar wali deewar par ek extra parcel lautta hai, neeche wali par kuch nahi. To returns `base + max(0, x - t)` hain. Block me shift, low, high, base aur t rakho. Do blocks jodne ke liye x = 0 aur x = c ka result nikaalo. Blocks segment tree me rakho aur range ke blocks left se right lagao.

## Code likho

Input padho, `shelfReport` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:post-office-shelf-parcels-retu-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: returns ko ghanton ke total sum se nikaalna, jisme wo parcels bhi gin jaate hain jo postman ne liye hi nahi.

**Jab x ka function pehle slope 0 aur phir 1 se badhe, to uski do end values use poora bata deti hain.**

## Samasya

**Budget ke andar sabse zyada stars wale add-ons chuno, jab daam bahut bade aur stars chhote hain.**

```text
Input       Output
4 1000000   10
600000 7
500000 5
500000 5
900000 9
```

Do barabar add-ons milkar theek 1000000 ke hain aur 10 stars dete hain, jo mehenge wale ke 9 se zyada hai.

## Samasya samjho

- Har add-on ek baar book hota hai ya bilkul nahi.
- Paisa bach jaye to chalta hai.
- Budget arab paise tak ho sakta hai, par saare stars milkar zyada se zyada 10000 hain.

> **Note:** Paise par chalne wali aam table ban hi nahi sakti.

## Hal tak pahuncho

### Example 1: sabse achha ratio ek jaal hai

Budget 10 lo aur add-ons (6 paise, 8 stars), (5, 6), (5, 6). Pehle ka ratio sabse achha hai, par phir kuch aur fit nahi hota aur 8 milte hain. Baaki do 10 ke hain aur 12 dete hain.

**Kyun ye example?** Ye dikhata hai ki chhote numbers par bhi greedy galat hai.

### Brute force

Add-ons ke saare sets try karo. 100 add-ons ke 2^100 sets hote hain, bahut zyada.

### Optimal

Table ko ulta karo. `low[v]` theek `v` stars wale set ka sabse kam daam hai. `low[0]` 0 hai aur baaki shuru me bahut bade. Har add-on ke liye `v` ko upar se neeche chalao aur `low[v]` ko `low[v - stars] + price` se milao. Ulta chalne se add-on ek hi baar lagta hai. Aakhir me jawab sabse bada `v` hai jiska `low[v]` `B` se zyada nahi. Kaam zyada se zyada 100 × 10000, yaani das lakh steps.

## Code likho

Input padho, `mostStars` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tour-packages-with-huge-budget-run]]

Time complexity O(n · S), S is the sum of the stars hai aur extra space O(S) hai.

Aam galti: daam 32-bit integer me rakhna. Add-ons ka jod 100 arab paise tak ja sakta hai.

**Capacity bahut badi aur values chhoti hon to table ko value se index karo.**

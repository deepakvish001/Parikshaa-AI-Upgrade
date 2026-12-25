## Samasya

**Har joining month ke liye batao ki uske kitne hisse ne 1 se k mahine baad phir order kiya.**

```text
Input            Output
1                2024-12 2 0.5000 NaN
5 2              2025-01 1 NaN NaN
anu 2024-12-05
bim 2024-12-20
anu 2025-01-02
anu 2025-01-30
chi 2025-01-15
```

December group mein 2 customers hain aur 1 ne January mein order kiya, to share 0.5. February abhi aaya nahi.

## Samasya samjho

- Ek customer mahine mein ek hi baar gina jaata hai, chahe kitne bhi order ho.
- Bina order wala month 0 deta hai, jo month aaya hi nahi wo NaN.

> **Note:** latest month poore data ka hai, kisi ek group ka nahi.

## Hal tak pahuncho

### Example 1: naye saal ke paar

Orders lo: hari 2023-12, hari 2024-02, ira 2023-12. Dono 2023-12 mein aaye, size 2. Month number se January offset 1 aur February offset 2 hai. January mein kisi ne order nahi kiya: 0. February mein do mein se ek: 0.5. k = 3 par March latest order ke baad hai: NaN.

**Kyun ye example?** ek hi row mein saal badalna, zero aur NaN dikhte hain.

### Brute force

Har customer ke months ka set rakho aur har group aur offset par har member se poochho. Yahan ye theek hai; har cell ke liye poora frame filter karna theek nahi hota.

### Optimal

Month number `year * 12 + month - 1` banao. Repeat hone wali (customer, month) jodiyan hatao. `transform("min")` har row ko joining month deta hai, aur difference offset hai. (joining month, offset) par rows gino, unstack karo, columns reindex karo taaki gayab offsets 0 banein, column 0 se divide karo, phir latest month ke baad wale cells mask karo.

## Code likho

Input padho, `retention` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n + groups * k) hai.

Aam galti: poore table ko 0 se bhar dena, jisse naya group aisa dikhta hai jaise sab chale gaye.

**Zero matlab koi wapas nahi aaya; NaN matlab abhi pata nahi chal sakta.**

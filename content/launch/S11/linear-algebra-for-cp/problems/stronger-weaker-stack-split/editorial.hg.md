## Samasya

**Tukdon ko do bundles me baanto taaki chhota bundle code sabse bada ho.**

```text
Input   Output
2       3
3 7
```

Total `3 ^ 7 = 4` hai. Code 3 wala bundle doosre ko 7 deta hai, aur chhota 3 hai. Bit 2 par 0 wala koi subset isse bada nahi.

## Samasya samjho

- Ek bundle koi bhi subset hai; uska code `x` hai.
- Tab doosre bundle ka code `x ^ T` hai, jahan `T` sabka XOR hai.
- Sirf `min(x, x ^ T)` ki value matter karti hai.

> **Note:** Codes `2^60` tak jaate hain, to 64 bit integers lo.

## Hal tak pahuncho

### Example 1: ek high bit wala total

Codes 9, 12 aur 1 lo, total 4. Subset XOR hain 0, 1, 4, 5, 8, 9, 12, 13. Bit 2 par 0 wale 0, 1, 8, 9 hain, to jawab 9 hai, jiska partner 13 hai.

**Kyun ye example?** Sabse achhi value 9 me critical bit wala code bahar rehta hai, aur baaki codes phir bhi kaam aate hain.

### Brute force

Baantne ke saare `2^n` tareeke try karo. 40000 tukdon se bahut pehle hi namumkin.

### Optimal

`x` aur `x ^ T` pehli baar `T` ke top bit par alag hote hain, to chhoti value me wahan 0 hai. Har chhoti value aisa subset XOR hai, isliye wahan 0 wala sabse bada subset XOR chahiye. Bit wala ek code pivot banao aur use bit wale har doosre code me XOR karo. Naye codes theek wahi set banate hain. Unka basis banao aur upar se maximum lo. `T` 0 ho to kuch saaf nahi karna.

## Code likho

Input padho, `bestWeakerBundle` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:stronger-weaker-stack-split-run]]

Time complexity O(n · 60) hai aur extra space O(60) hai.

Aam galti: bit wale codes ko hata dena. Unme se do milkar bit saaf karte hain aur jawab de sakte hain.

**XOR span me kisi bit ko 0 rakhna ho to pehle usi bit ko eliminate karo.**

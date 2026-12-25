## Samasya

**Har terrace se ek kyaari lo, side me zyada se zyada ek kyaari hatkar, taaki kilo sabse zyada hon.**

```text
Input   Output
3 3     14
4 1 2
1 1 9
7 3 1
```

2, 9 aur 3 wali har kyaari pichhli ke paas hai, aur unka jod 14 hai.

## Samasya samjho

- Har terrace se theek ek kyaari leni hai.
- Agli kyaari theek neeche ya ek step side me hoti hai.
- Shuruaati kyaari kuch bhi ho sakti hai.

> **Note:** Badi kyaari tabhi kaam ki hai jab us tak achha raasta jaata ho.

## Hal tak pahuncho

### Example 1: doosra terrace

Upar `3 6 1` aur neeche `4 2 8` lo. Neeche ki kyaari 0 ke pehle 3 ya 6 ho sakta hai, to 4 + 6 = 10. Kyaari 1 ko 2 + 6 = 8. Kyaari 2 ke pehle 6 ya 1, to 8 + 6 = 14. Jawab 14.

**Kyun ye example?** Isse teen choices aur kinaron par kam choices dikhti hain.

### Brute force

Har terrace par teeno moves try karo. 300 terrace par karib 3 ki power 299 raaste hain.

### Optimal

Kisi kyaari par khatam hone wala best total uske kilo + us se pehle aa sakne wali kyaariyon ke totals me se sabse bada hai. Upar wale terrace ka ek array rakho aur abhi wale ke liye naya banao. Jawab aakhri array ka max hai.

## Code likho

Input padho, `mostKilos` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:terrace-rows-most-tomatoes-run]]

Time complexity O(n · m) hai aur extra space O(m) hai.

Aam galti: purane array ko padhte hue hi badalna, jisse do terrace mil jaate hain.

**Har row ko sirf upar wali row chahiye.**

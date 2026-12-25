## Samasya

**Ghere ki khaali kyaariyan rangne ke tareeke gino jisme padosi alag hon.**

```text
Input   Output
9 3 4   12
1 1
3 1
4 2
7 2
```

Lagi kyaariyan ghere ko 1, 0, 2 aur 2 length ke chaar gaps me kaat-ti hain. Unke tareeke 2, 1, 2 aur 3 hain, product 12.

## Samasya samjho

- Lagi hui kyaari apne pehle wale gap ko baad wale gap se alag kar deti hai.
- Aakhri lagi kyaari ke baad wala gap ghoom kar pehli tak jaata hai.
- Koi lagi kyaari na ho to poora ghera ek alag case hai.

> **Note:** Ghera bahut bada ho sakta hai, par sirf gaps matter karte hain, aur gaps lagi kyaariyon jitne hi hain.

## Hal tak pahuncho

### Example 1: ek chhota gap jiske dono sire same hain

Dono sire rang A ke hon, beech me 2 khaali kyaariyan aur 4 rang. Pehli ke 3 choices. Doosri ko pehli se aur A se alag hona hai, to 2 choices. Kul 6 tareeke. Formula bhi (3^3 - 3) / 4 = 6 deta hai.

**Kyun ye example?** Isse dikhta hai ki same length par bhi same sire aur alag sire ka jawab alag hai.

### Brute force

Har khaali kyaari me saare rang try karo. Ek arab kyaariyon par ye namumkin hai, aur kyaari-dar-kyaari table bhi ek arab steps leti hai.

### Optimal

Do fixed rangon ke beech L kyaariyon ki row me har kyaari ke baayein padosi ke baad k - 1 choices hain, par aakhri ko daayein sire se bhi alag hona hai. Bure cases ko baar baar ghatao, yaani aakhri kyaari par inclusion-exclusion, to hints wale seedhe formula milte hain. Lagi kyaariyon ko sort karo, ghere par har padosi jodi lo aur guna karo. Length 0 ke gap me same rang ka jawab 0 aata hai, to clash ka alag check nahi chahiye. Koi lagi kyaari na ho to (k-1)^n + (-1)^n (k-1).

## Code likho

Input padho, `countPlantings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:pond-ring-beds-half-planted-run]]

Time complexity O(m log n) hai aur extra space O(m) hai.

Aam galti: aakhri lagi kyaari se pehli tak wala gap bhool jaana.

**Fixed jagah ginti wale sawaal ko independent tukdon me kaat deti hain.**

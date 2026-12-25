## Samasya

**Kitne bhi groups aur kitne bhi weights lo, aur load ka hisaab karo.**

```text
Input     Output
2         3 32 1
20 2      0 0 0
2 12 25
1 20
15 0
```

Pehli bus ke do groups judkar 12, 25, 20 bante hain. Sirf 25 20 se zyada hai, isliye loaded weight 32 hai. Doosri bus mein koi group nahi, to dono functions ko kuch extra nahi milta aur jawab saare zero hai.

## Samasya samjho

- Weights alag alag arguments ban kar aate hain, ek array ban kar nahi.
- Groups ki ginti fixed nahi hai aur zero ho sakti hai.

> **Note:** limit ke barabar wala bag load hota hai.

## Hal tak pahuncho

### Example 1: teen porters

Limit 8 aur groups `[8]`, `[]`, `[9, 2]` lo. `joinGroups` ko teen arguments milte hain aur uske rest parameter mein teeno arrays hain; khol kar 8, 9, 2 milte hain. Call `loadSheet(8, ...all)` ban jaata hai `loadSheet(8, 8, 9, 2)`. Pehla 8 `limit` hai, baaki teen `weights` mein jaate hain. Result: 3 bags, 10 loaded, 1 bhaari.

**Kyun ye example?** wahi number ek baar limit hai aur ek baar bag.

### Brute force

Har normal function ke paas `arguments` object hota hai jisme di gayi saari values hoti hain. Index 1 se loop chalana kaam karta hai, par ye asli array nahi hai, aur arrow functions mein hota hi nahi.

### Optimal

Aakhri parameter `...groups` aur `...weights` likho. JavaScript bache arguments ek naye array mein jama karta hai, jo kuch na hone par khali hota hai. Groups ko do loops se kholo. Phir weights par ek baar chalo: halka bag total mein jodo, bhaari ko gino. Bags ki ginti array ki length hai.

## Code likho

Input padho, `loadSheet` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total weights) hai aur extra space O(total weights) hai.

Aam galti: bina dots ke `loadSheet(limit, weights)` likhna; tab `weights` sirf pehla bag hota hai, ek number, list nahi.

**Definition mein dots arguments ko sametate hain; call mein dots unhe failate hain.**

## Samasya

**Total kam se kam T wale pairs me se Kabir ke zyada run wala hissa nikalo.**

```text
Input        Output
4 2 55       1 2
10 40 60 5
20 50
```

Aath me se chhe pairs 55 tak pahunchte hain. In chhe me se teen me Kabir aage hai, to jawab `1 2`.

## Samasya samjho

- Har list se ek score aata hai, aur har pair ka chance barabar hai.
- Khabar "total kam se kam `T`" baaki saare pairs hata deti hai.
- Jawab bache hue pairs ka hissa hai, saare `n × m` pairs ka nahi.

> **Note:** 50000 ki lists se 2500000000 pairs bante hain. Unhe ek-ek karke nahi dekh sakte.

## Hal tak pahuncho

### Example 1: ek chhoti si scorebook

Kabir 1 aur 4, Meher 2 aur 3, aur `T = 6` lo. Totals 3, 4, 6 aur 7 hain. Sirf (4,2) aur (4,3) 6 tak pahunchte hain. Dono me Kabir aage hai, to chance `1 1`. Khabar ke bina ye 4 me se 2 tha.

**Kyun ye example?** Kuch pata chalte hi usi event ka chance badal jaata hai.

### Brute force

Saare pairs try karo aur do counters rakho. Ye sahi hai, par 2500000000 steps bahut zyada hain.

### Optimal

`P(aage | total) = count(aage aur total) / count(total)`, kyunki dono ka `n × m` kat jaata hai. Meher ke scores sort karo. Kabir ke har score `x` ke liye `y >= T - x` wale scores ek suffix hain, aur unme `y < x` wale ek block. Do binary search dono size de dete hain. Sab `x` par jodo aur gcd se reduce karo.

## Code likho

Input padho, `aheadChance` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-scorebook-first-batter-a-run]]

Time complexity O((n + m) log m) hai aur extra space O(m) hai.

Aam galti: `n × m` se bhaag dena. Usse dono baatein saath hone ka chance milta hai, khabar ke baad wala chance nahi.

**Shart cases ki list chhoti kar deti hai; usi ke andar dobara gino.**

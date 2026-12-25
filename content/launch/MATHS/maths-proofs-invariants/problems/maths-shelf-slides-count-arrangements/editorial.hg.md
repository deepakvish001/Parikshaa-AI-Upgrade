## Samasya

**Theek k kitabon ke blocks sarka kar ban sakne wali shelves gino.**

```text
Input   Output
5 2     3
11010
```

Teen shelves hain 11010, 01110 aur 01011. Do kitabon ka ek pack teeno gaps me se kisi me ja sakta hai, aur akeli kitab apne gap me rehti hai.

## Samasya samjho

- Ek move ek khaali jagah ko bagal ke theek `k` kitabon wale block se badalta hai.
- Khaali jagahein ek doosre ko kabhi paar nahi karti.
- Ginti bahut badi ho sakti hai, isliye modulo 1000000007.

> **Note:** Shuru wali shelf bhi ginti me hai.

## Hal tak pahuncho

### Example 1: do khaali jagah aur kuch kitabein

k = 3 aur shelf 1111010 lo. Gaps me 4, 1 aur 0 kitabein hain, remainders 1, 1, 0. Ek poora pack hai aur teen gaps use le sakte hain, to jawab 3.

**Kyun ye example?** Isse dikhta hai ki remainder apne gap me rehta hai jabki packs ghoomte hain.

### Brute force

Har pahunchne wali shelf khojo. n 200000 ke paas ho to ginti bahut hi badi hai.

### Optimal

Move ek zero ke ek taraf se k kitabein doosri taraf le jaata hai, to sirf us zero ke aas paas ke do gaps theek k se badalte hain. Har gap ki lambai mod k wahi rehti hai. k ke packs padosi gaps me aazad ghoomte hain, to koi bhi batwara mumkin hai. Stars and bars: m packs, z+1 gaps, C(m + z, z), factorials aur inverse se.

## Code likho

Input padho, `countShelves` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-shelf-slides-count-arran-run]]

Time complexity O(n + log M) hai aur extra space O(n) hai.

Aam galti: kul kitabon ko k se divide karna, jisse alag gaps ki kitabein mil jaati hain.

**Jo move badal nahi sakta wo dhoondo, phir wo sab gino jo use bachata hai.**

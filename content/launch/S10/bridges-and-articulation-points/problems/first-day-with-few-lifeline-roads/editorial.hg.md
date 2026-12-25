## Samasya

**Wo pehla din batao jiske ant tak zyada se zyada k sadkein lifeline hon, jab har din ek sadak judti hai.**

```text
Input     Output
5 4 2 1   2
1 2
2 3
3 4
4 5
1 3
3 5
```

5 gaon ki line me 4 lifelines hain. Har planned sadak do lifelines par loop banati hai, to ginti 4, 2, 0 chalti hai aur din 2 par pehli baar 1 ya kam hoti hai.

## Samasya samjho

- Lifeline wo sadak hai jise band karne par map toot jaata hai.
- Purani sadkein sab ko jodti hain, isliye planned sadak lifelines sirf hata sakti hai, jod nahi sakti.
- Jawab `0` din 1 se pehle wale map ke baare me hai.

> **Note:** Planned sadkein bhi sadkein hain, par unme se koi kabhi lifeline nahi ho sakti, kyunki uske dono sire pehle se jude the.

## Hal tak pahuncho

### Example 1: do sadkein jo ek hissa do baar dhakti hain

Line 1-2-3-4 lo aur k = 0. Din 1 par 1-3 judti hai: lifelines 1-2 aur 2-3 gayab, 1 bachti hai. Din 2 par 1-2 judti hai: us hisse me lifeline hai hi nahi, to kuch nahi badalta. Din 3 par 2-4 judti hai: lifeline 3-4 bhi gayab, jawab 3 hai.

**Kyun ye example?** Isse dikhta hai ki lifeline ek hi baar hatani hai, chahe kai planned sadkein uske upar se guzrein.

### Brute force

Har din ke baad har sadak band karke search karo aur lifelines dobara gino. 30000 dino ke saath ye kisi bhi limit se bahut bahar hai.

### Optimal

Purane map par ek baar search karke low-link se lifelines mark karo. Search tree me planned sadak `u v`, `u` se `v` tak ke tree path ke saath loop banati hai, to theek us path ki lifelines khatam hoti hain. Un gaon ke union-find groups rakho jinke beech lifeline nahi, har group ka naam uska sabse upar wala gaon. Jab tak dono groups alag hain, gehre wale ko uske parent me milao aur ginti ghatao. Har merge ek hi baar hota hai, to saare din milakar lagbhag linear time lagta hai. Dino par binary search aur har baar nayi search bhi chalti hai, par mehngi hai.

## Code likho

Input padho, `fewLifelinesDay` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:first-day-with-few-lifeline-ro-run]]

Time complexity O(n + m + q · α(n)) hai aur extra space O(n + m) hai.

Aam galti: har planned sadak ke liye path par ek-ek gaon chalna. Lambi line par ye karodon steps ban jaate hain.

**Jab edges sirf aati hain, har bridge ek hi baar marta hai, to uska daam ek hi baar do.**

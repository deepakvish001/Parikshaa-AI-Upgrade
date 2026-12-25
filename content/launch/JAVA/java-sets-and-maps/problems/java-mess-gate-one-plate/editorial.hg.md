## Samasya

**Har gate pehli visit aur doosri visit mein farak kaise kare, aur alag students kaise gine?**

```text
Input     Output
4         yes 1
L Ravi    yes 2
L Meena   no 2
L Ravi    yes 1
D Ravi    2 1
```

Lunch par Ravi aur Meena naye hain, to ginti 1 aur phir 2 hoti hai. Ravi dobara aaya to naya nahi hai. Dinner par yaad khali hai, isliye Ravi wahan naya hai.

## Samasya samjho

- Har gate object ki apni yaad honi chahiye.
- Ginti alag naamon ki hai, koshishon ki nahi.
- `Ravi` aur `ravi` barabar strings nahi hain.

> **Note:** `enter` ka jawab aur nayi ginti saath mein print hote hain, isliye `count` padhne se pehle set update ho chuka hona chahiye.

## Hal tak pahuncho

### Example 1: dinner par doosri koshish

Dinner gate khali shuru hota hai. Kiran aati hai: `add` naam daalta hai aur `true` deta hai, size 1 hai. Kiran dobara aati hai: naam pehle se hai, to `add` `false` deta hai aur size 1 hi rehta hai. Phir chhote k wala kiran aata hai: alag string hai, to `add` `true` deta hai aur size 2 ho jaata hai.

**Kyun ye example?** isme mana karna, na badalne wali ginti aur case ka asar teeno dikhte hain.

### Brute force

Naamon ki ek `ArrayList` rakho aur daalne se pehle `contains` call karo. Jawab sahi aata hai, par list ka `contains` naam ek ek karke padhta hai. 20000 alag naamon par ye lagbhag 200000000 comparisons hain.

### Optimal

`HashSet` koi value do baar nahi rakhta. Wo string ke hash code se sahi jagah ke paas pahunchta hai aur `equals` se match pakka karta hai, isliye `add`, `contains` aur `size` lagbhag constant time lete hain. `add` `true` tabhi deta hai jab set sach mein bada hua, aur yahi `enter` ka jawab hai. Set ko normal field banao, taaki har `MessGate` object ko apna set mile.

## Code likho

Ek `MessGate` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: set ke aage `static` likh dena; phir dono gates ek hi set share karte hain, aur jisne lunch khaya use dinner par mana ho jaata hai.

**Set "kya ye pehle dekha hai?" ka jawab deta hai, aur `add` yaad rakhte rakhte bata bhi deta hai.**

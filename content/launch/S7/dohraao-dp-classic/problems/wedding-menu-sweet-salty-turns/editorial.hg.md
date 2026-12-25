## Samasya

**Dono kramon me milne wali sabse lambi list batao jisme meethi aur namkeen dishes baari baari aayen.**

```text
Input    Output
aXbYcZ   4
XaYbcZ
```

Pehle sample me `aYcZ` dono kramon me padhi ja sakti hai aur har step par kind badalti hai, to jawab 4 hai.

## Samasya samjho

- Capital letters meethe hain aur small letters namkeen.
- List ko dono strings ka kram rakhna hai.
- List ke do padosi hamesha alag kind ke hote hain.

> **Note:** Pehle saadhi common list nikaal kar baad me kaat-chhaant karna kaam nahi karta.

## Hal tak pahuncho

### Example 1: lagataar do meethe

Dono halwaiyon ke liye `ABc` lo. Common list `ABc` me A aur B saath hain, dono meethe. `Ac` ya `Bc` baari wali hain aur lambai 2 hai.

**Kyun ye example?** Isse dikhta hai ki baari ka niyam jawab hi badal deta hai.

### Brute force

Har kram se dishes chhodne ke saare tareeke banao aur compare karo. 1000 dishes par ye 2^1000 lists hain.

### Optimal

Common subsequence table ki do rows rakho. `sweet[j]` hai `a` ki ab tak padhi dishes aur `b` ki pehli j se bani meethe par khatam sabse lambi list, aur `salty[j]` namkeen ke liye. Purani rows copy karo, baayein padosi ka bada lo, aur letter match hone par doosre kind ki diagonal value me 1 jodo: meetha match `salty` ko badhata hai, namkeen match `sweet` ko. Jawab dono ki aakhri values me bada hai.

## Code likho

Input padho, `longestFeast` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:wedding-menu-sweet-salty-turns-run]]

Time complexity O(n · m) hai aur extra space O(m) hai.

Aam galti: usi kind ki table ko badhana, ya har cell me ek hi number rakhna.

**Agla chunaav jis baat par nirbhar ho, use state me rakho.**

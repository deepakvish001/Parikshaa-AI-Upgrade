## Samasya

**Jab kuch pairs seedhe nahi jud sakte, tab saare gaon sabse saste me jodo.**

```text
Input       Output
5 4         34
1 5 2 8 4
1 2
1 3
1 5
2 3
```

Gaon 1 ki fee sabse kam hai par wo gaon 2, 3 aur 5 se kata hai, to uski cable 9 me gaon 4 ko jaati hai. Baaki cables 3-5, 2-5 aur 3-4 hain, aur total 34 hai.

## Samasya samjho

- Lagbhag saare pairs allowed hain, to unhe list nahi kar sakte.
- Cable ka kharcha dono fees ka sum hai.
- Allowed cables se sab na bhi jud paayein.

> **Note:** Gorge sirf seedhi cable rokta hai.

## Hal tak pahuncho

### Example 1: ek sasta gaon jo madad nahi kar paata

Fees 1, 2, 6 aur gaon 1 aur 2 ke beech gorge. Allowed cables 1-3 (7) aur 2-3 (8) hain. Dono chahiye, to jawab 15 hai, chahe sabse saste gaon 1 aur 2 hi hon.

**Kyun ye example?** Sabse saste gaon ke beech wala greedy link mana ho sakta hai.

### Brute force

Saare allowed pairs likho aur Kruskal chalao. Pairs 450 million tak ho sakte hain.

### Optimal

Boruvka: har round me har group doosre group tak apni sabse sasti cable leta hai, to groups kam se kam aadhe ho jaate hain. Gaon ko fee se ek baar sort karo. Gaon `t` ke liye sabse saste se chalo jab tak doosre group ka bina gorge wala gaon na mile. Apne group ki lagataar line pehle se bane jump se skip karo. Line ke baad doosre group ka gaon aata hai, jo ya to walk rokta hai ya `t` ki ek gorge kharch karta hai. To ek round `O(n + k)` hai. Koi round kuch na jode to `-1`.

## Code likho

Input padho, `cableCost` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cable-network-around-blocked-v-run]]

Time complexity O((n + k) log n) hai aur extra space O(n + k) hai.

Aam galti: apne group ko ek ek gaon karke paar karna, jo bada group bante hi quadratic ho jaata hai.

**Jab lagbhag har edge maujood ho, to sirf gayab edges ki keemat do.**

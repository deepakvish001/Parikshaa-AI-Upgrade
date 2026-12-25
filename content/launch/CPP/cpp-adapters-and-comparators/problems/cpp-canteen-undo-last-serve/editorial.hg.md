## Samasya

**Sabse jaldi wala order pehle serve karo aur phir bhi serves ko wapas le sako, haal wala pehle, ye kaise?**

```text
Input   Output
8       2
1 7     2
1 3     2
2       1
3       1
2       2
2
3
3
```

Order 2 ko 3 minute lagte hain, to wo order 1 se pehle serve hota hai. Undo use waiting mein wapas laata hai, aur agla serve use phir chunta hai. Dono serve hone ke baad do undo pehle 1 aur phir 2 dete hain.

## Samasya samjho

- Token kabhi nahi badalta, order wapas aaye tab bhi.
- Undo ek baar mein ek serve peeche jaata hai, jab tak serves bache hain.
- Wapas liya gaya serve dobara wapas nahi liya ja sakta.

> **Note:** wapas aaya order beech mein aaye saare orders se muqabla karta hai.

## Hal tak pahuncho

### Example 1: purana order naye ke saamne

Order 1 ko 6 minute chahiye aur wo serve ho jaata hai. 4 minute wala order 2 aata hai. Undo order 1 ko wapas laata hai. Ab heap mein dono hain, aur serve pehle order 2 aur phir order 1 chunta hai.

**Kyun ye example?** wapas aaya order seedha aage nahi aata; uspar bhi wahi rule lagta hai.

### Brute force

Waiting orders `vector` mein rakho aur har serve par search ya sort karo. 90000 lines mein hazaaron orders par wahi kaam baar baar hota hai.

### Optimal

Do containers lo. `Order` ka `priority_queue`, jiska comparator kehta hai "zyada minutes, ya barabar minutes aur bada token, baad mein jaayega", waiting orders rakhta hai. `stack` serve hue orders rakhta hai, to uska top hamesha sabse haal ka serve hai. Serve heap se stack mein ek order le jaata hai; undo stack se heap mein. Dono pehle `empty()` check karte hain. Har operation zyada se zyada logarithm ka hai.

## Code likho

Ek `Counter` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q log q) hai aur extra space O(q) hai.

Aam galti: sirf aakhri serve hua token yaad rakhna, jisse dusre undo ke paas dene ko kuch nahi hota.

**Heap batata hai "sabse chhota kaun", stack batata hai "aakhri kaun".**

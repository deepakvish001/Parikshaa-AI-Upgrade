## Samasya

**Batao ki saare cards k lagataar numbers wale packs me baante ja sakte hain ya nahi.**

```text
Input         Output
6 3           YES
7 5 6 1 2 3
```

Sabse chhota card 1 hai, to ek pack 1, 2, 3 hai. Bacha hua sabse chhota 5 hai, to agla pack 5, 6, 7 hai. Koi card nahi bacha, jawab YES hai.

## Samasya samjho

- Har card use hona chahiye, to ek bhi bacha card matlab NO.
- Barabar numbers kabhi ek hi pack me nahi ho sakte.
- Input ke order ka koi matlab nahi.

> **Note:** Agar n, k ka multiple nahi hai, to turant NO keh sakte ho.

## Hal tak pahuncho

### Example 1: do overlap karne wale packs

k = 3 aur cards 2, 3, 3, 4, 4, 5 lo. Sabse chhota 2 hai, to ek pack 2, 3, 4 hai. Bache 3, 4, 5, jo doosra pack banate hain. To jawab YES hai.

**Kyun ye example?** 3 aur 4 dono packs ko chahiye, to sirf alag numbers nahi, unki ginti bhi maayne rakhti hai.

### Brute force

Seedhi list me bacha hua sabse chhota card dhoondo aur use agle k minus 1 numbers ke saath hatao. 80000 cards me har search lambi hai, aur ye hazaaron baar hota hai.

### Optimal

Bache hue sabse chhote card ka koi chhota padosi nahi, to wo apne pack ki shuruaat hi karega. Yaani choice tay hai. Har number gino aur numbers ko badhte order me dekho. v ki c copies bachi hain to c packs v se shuru hote hain, to agle k numbers me se har ek se c ghatao. Kisi me c se kam ho to jawab NO hai. Interviewer phir pooch sakta hai ki packs k se lambe ho sakein to kya badlega.

## Code likho

Input padho, `canPack` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-gift-set-cards-in-a-ro-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: har alag number se sirf ek pack shuru karna, ya sirf remainders check karna.

**Sabse chhote card ke paas koi choice nahi, to uske peeche chalo.**

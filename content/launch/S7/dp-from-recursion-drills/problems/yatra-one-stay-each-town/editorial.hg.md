## Samasya

**Har sheher me teen me se ek jagah chuno taaki kharcha budget me aaye aur comfort sabse zyada ho.**

```text
Input          Output
2 10           15
2 3 5 8 8 9
3 4 4 5 7 12
```

Pehle 2 aur phir 7 kharch karne par comfort 15 milta hai, jo 10 me aane wali har jodi se zyada hai.

## Samasya samjho

- Har sheher ki line me kharcha aur comfort ki teen jodiyan hain.
- Har sheher me theherna zaroori hai; koi chhoot nahi sakta.
- -1 ka matlab budget kisi poore plan ke liye kam hai.

> **Note:** State: kitne sheher ho gaye aur kitna kharch hua. Transition: teen me se ek jagah. Base case: koi sheher nahi, kharch 0, comfort 0.

## Hal tak pahuncho

### Example 1: chhote budget wale do sheher

Budget 6. Sheher 1 me (2, 4) aur (4, 7). Sheher 2 me (2, 3) aur (4, 9). Budget me aane wale plan: (2, 4) + (2, 3) = 7, (2, 4) + (4, 9) = 13 aur (4, 7) + (2, 3) = 10.

**Kyun ye example?** Best plan pehle sheher me paisa bachakar doosre me kharch karta hai.

### Brute force

Shehron par teen choices ke saath recursion karo. 100 sheheron par ye 3 ki power 100 plans hain.

### Optimal

Ek jaise shehron ke baad ek jitna kharch karne wale do plans ka aage ka raasta same hai, to sirf behtar wala rakho. Isse B + 1 size ki table banti hai. Har sheher ke liye purani table se teeno jagahon ke saath nayi table bharo. Na banne wali rakam me -1 rahta hai aur use aage nahi badhaate.

## Code likho

Input padho, `bestTrip` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:yatra-one-stay-each-town-run]]

Time complexity O(n · B) hai aur extra space O(B) hai.

Aam galti: na banne wali rakam ke liye 0 rakhna, ya purani table copy karna, jisse sheher chhoot sakta hai.

**Har group se theek ek ka matlab hai har group ke liye nayi table.**

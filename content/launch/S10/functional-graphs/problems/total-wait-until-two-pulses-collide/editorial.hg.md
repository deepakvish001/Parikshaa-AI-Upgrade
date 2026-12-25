## Samasya

**Starts ki har jodi me un jodiyon ko gino jinke pulse kabhi milte hain aur pehle milne ke minutes jodo.**

```text
Input         Output
6             7 11
2 1 1 3 3 2
```

Transformer 1 aur 2 loop hain. Bahut der ke baad even time par 1, 4, 5 aur 6 wale pulse ek jagah hote hain, aur 2 aur 3 wale doosri. Jodi 4, 5 jaldi, transformer 3 par mil jaati hai.

## Samasya samjho

- Jodiyan unordered hain aur do alag starts lete hain.
- Ek baar saath aaye pulse saath rehte hain.
- Sirf milne wali jodiyan dono numbers me judti hain.

> **Note:** Sum 32 bit se bada ho sakta hai.

## Hal tak pahuncho

### Example 1: barabar lambai ki do branches

to = 1, 1, 1, 2, 3 lo. Transformer 1 khud par loop hai, to saari 10 jodiyan milti hain. Depths 0, 1, 1, 2, 2 hain. 4 ya 5 aur kisi upar wale start ki har jodi 2 ki hai. Jodi 2, 3 ki 1 hai. Jodi 4, 5 sirf transformer 1 par judti hai, to 2 ki hai.

**Kyun ye example?** Jodi 4, 5 ki depth barabar hai par branches alag, to use koi bachat nahi milti.

### Brute force

Har jodi simulate karo. Lagbhag 5 billion jodiyan hain.

### Optimal

Depth d wala pulse, jiska root loop position p par hai, bahut aage ke time par (p - d) mod L se tay hota hai. Jodiyan sirf ek hi aise group ke andar milti hain. Depths alag hon to gehra pulse abhi tree me hai jab doosra loop par hai, to badi depth se pehle nahi mil sakte, aur tab mil jaate hain. Depths barabar hon to dono ka root same hai aur wo wahan milte hain jahan unke tree raaste judte hain. Har group ki har jodi ke liye badi depth jodo. Phir har tree node ke neeche ki barabar depth wali jodiyon ki ginti ghatao: jodi utni baar ghatti hai jitne step uska milne wala node loop se door hai. Ye ginti depth arrays se karo aur sabse lambe child ka array dobara use karo, to har merge sirf chhoti height jitna mehenga hai.

## Code likho

Input padho, `collisionSums` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:total-wait-until-two-pulses-co-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: ye bhoolna ki ek tree me barabar depth wale starts loop se pehle hi mil jaate hain.

**Pehle dekho kaunsi walks kabhi ek hoti hain, phir tay karo kab.**

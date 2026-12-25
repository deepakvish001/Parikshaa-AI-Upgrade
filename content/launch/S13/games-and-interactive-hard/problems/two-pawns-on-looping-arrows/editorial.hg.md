## Samasya

**Do pyaadon ke saare starts par gino ki pehla khiladi kitni baar jeetta hai, haarta hai ya draw karta hai.**

```text
Input   Output
7 10    20 9 20
1 2
1 3
2 3
4 1
4 5
5 4
5 3
6 7
7 6
7 2
```

Spot 1 se 5 ki values 2, 1, 0, 0 aur 1 hain. Barabar values 1 + 4 + 4 = 9 haare hue starts deti hain, aur alag values 16 jeete hue. Spot 6 aur 7 endless hain. Sirf spot 7 se bahar ka raasta hai, value 1 par, to wo 2 ya 5 wale saathi ke saath jeetta hai: 4 aur starts.

## Samasya samjho

- Dono pyaade ek hi spot se shuru kar sakte hain.
- Ek chaal me sirf ek pyaada chalta hai; doosra ruka rehta hai.
- Hamesha chalne wala game koi nahi rok sakta, to wo draw hai.

> **Note:** Teeno ginti ka jod hamesha `n · n` hota hai.

## Hal tak pahuncho

### Example 1: ek harmless arrow

Spot A se ek arrow B par jaata hai. Spot B se arrows A par aur ek end spot E par jaate hain. Tum A se B par jao to main E par jaata hoon. To A bhi E jaisa haara hua hai aur uski value 0 hai, jabki A aur B ek circle banate hain.

**Kyun ye example?** Isse dikhta hai ki circle par bhi spot ki value ho sakti hai.

### Brute force

Spots ki won aur lost jodiyan peeche se mark karo. 20000 spots par 400 million jodiyan hain, aur har ek me kai chaalein.

### Optimal

Values level by level baanto. Level `k` par spot ke arrows `k` se chhoti saari values par hone chahiye. Baaki har arrow aise spot par jaaye jisse khud value `k` par arrow hai: us chaal ka jawab wapas jaana hai. Khatarnaak arrows ke counter ke saath backward search aise saare spots dhoondhta hai. Value `k` wale spot ko `k` arrows chahiye, to zyada se zyada karib `√(2m)` levels hain. Phir gino: barabar values haarti hain, alag values jeetti hain, do endless spots draw hain. Endless spot aur value `g` wala saathi tabhi jeet hai jab endless se value `g` par arrow ho.

## Code likho

Input padho, `countStarts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-pawns-on-looping-arrows-run]]

Time complexity O((n + m) · √m) hai aur extra space O(n + m) hai.

Aam galti: endless spot wali har jodi ko draw kehna. Pehla khiladi barabar value par nikal kar jeet sakta hai.

**Jo chaal wapas li ja sakti hai wo ginti me nahi aati.**

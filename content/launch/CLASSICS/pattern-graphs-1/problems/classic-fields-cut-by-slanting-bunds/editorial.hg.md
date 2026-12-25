## Samasya

**Batao mendhein square khet ko zameen ke kitne tukdon me kaatti hain.**

```text
Input   Output
2       5
/\
\/
```

Chaaron mendh khet ki ek side ke beech se agli side ke beech tak jaati hain. Milkar wo ek diamond band karti hain. Diamond ek tukda hai aur uske bahar ke chaar kone chaar aur, to 5.

## Samasya samjho

- Mendh plot ke ek diagonal par bani deewar hai.
- Paani mendh ke ek taraf plot ke andar aazaadi se chalta hai, aur do plot ki saanjhi side paar karta hai.
- Bina mendh wala khet ek tukda hai.

> **Note:** Ek plot me do alag tukdon ke hisse ho sakte hain, isliye ginne ki unit plot se chhoti honi chahiye.

## Hal tak pahuncho

### Example 1: do plot paar karti ek chhoti deewar

2 by 2 plot lo jisme upar-left me `\` aur neeche-right me `\` hai, baaki do khaali. Dono mendh khet ke upar-left kone se neeche-right kone tak ek deewar banati hain. Khet upar wale aur neeche wale hisse me bat jaata hai: 2 tukde.

**Kyun ye example?** Dono mendh sirf beech wale point par milti hain. Isse dikhta hai ki aise point se paani nahi nikalna chahiye.

### Brute force

Har plot ko 3 by 3 chhote khaane banao aur mendh wala diagonal rang do. Khaali khaano par flood fill chalao aur fill gino. Ye sahi aur linear hai, par har plot par 9 khaane lagte hain. 2 by 2 tasveer kaafi lagti hai par hai nahi.

### Optimal

Har plot ko dono diagonal se chaar triangle me kaato. `/` top ko left ke saath aur right ko bottom ke saath rakhta hai. `\` top ko right ke saath aur bottom ko left ke saath rakhta hai. Khaali plot chaaron jodta hai. Right triangle agle plot ke left se milta hai, aur bottom neeche wale ke top se. Sab union karo aur groups gino.

## Code likho

Input padho, `countPieces` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-fields-cut-by-slanting-run]]

Time complexity O(n²), times a near-constant from union find hai aur extra space O(n²) hai.

Aam galti: har plot ko ek hi node maanna, ya use 2 by 2 banana, jisse wo raaste band ho jaate hain jahan se paani nikal sakta hai.

**Jab line cell ko kaatti hai, to cell ko bhi kaato, phir saada union find regions gin deta hai.**

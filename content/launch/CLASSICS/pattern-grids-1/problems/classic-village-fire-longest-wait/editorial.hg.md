## Samasya

**Wo zyada se zyada minute batao jitna Bhola ruk kar bhi gate se nikal sake.**

```text
Input      Output
2 8        2
S..E....
#######F
```

Aag ko gate tak 5 minute lagte hain aur Bhola ko 3. 2 minute rukne par wo aag ke saath pahunchta hai, jo gate par allowed hai.

## Samasya samjho

- Aag har `F` se ek saath shuru hoti hai.
- Raaste me Bhola ko aag se strictly aage rehna hai; `E` par barabari kaafi hai.
- `-1` aur `1000000000` ka matlab hai kabhi nahi aur koi bhi intezaar.

> **Note:** Aag ek minute me ek cell se dheemi nahi chalti, aur yahi antar ko dono taraf se baandhta hai.

## Hal tak pahuncho

### Example 1: ek gali jisme aag Bhola ke peeche hai

`E..S...F` lo. Aag ko gate tak 7 minute lagte hain, Bhola ko 3, to antar 4 hai. Lekin 4 minute rukne par aag pehle hi `S` par hai, to jawab 3 hai.

**Kyun ye example?** Isse dikhta hai ki antar khud fail ho sakta hai, chahe gate theek lage.

### Brute force

0 se har intezaar try karo aur poora scene minute by minute chalao. Ek baar chalane me saare cells kai baar dekhe jaate hain, aur intezaar hazaaron ho sakte hain.

### Optimal

Saari aag wale cells se ek saath BFS chalao, aur `S` se BFS. `E` par aag ka time minus chalne ki doori ko antar kaho. Isse zyada rukna kaam nahi karega. Antar se ek kam rukna sabse chhote raaste par hamesha chalta hai, kyunki padosi cells me aag ke time ka farq zyada se zyada 1 hai, to raaste ka har cell aage rehta hai. Isliye sirf antar ko jaanchna hai: `S` se us minute se shuru hone wala BFS jo cell me aag se pehle hi jaaye.

## Code likho

Input padho, `longestWait` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-village-fire-longest-w-run]]

Time complexity O(R · C) hai aur extra space O(R · C) hai.

Aam galti: sirf gate ya uske padosi se faisla karna. Aag peeche se, shuru ke paas, pakad rahi ho sakti hai.

**Jab jawab do hi values me se ek ho sakta hai, to bound nikaalo aur ek baar jaancho.**

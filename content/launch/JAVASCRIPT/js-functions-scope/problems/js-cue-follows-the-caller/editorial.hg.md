## Samasya

**Actor ka banaya function usi actor ki taraf kaise ishaara kare, chahe koi bhi chalaye?**

```text
Input                   Output
ravi meena              ravi 1+2: action roll camera
3                       ravi 1+0: action
make A 1 action
run 1 B 2 roll camera
run 1 N 0
```

Function 1 A par bana tha, isliye dono runs ravi print karte hain. Pehla run do naye words jodta hai, doosra koi nahi, aur kuch bhi aage nahi jaata.

## Samasya samjho

- Naam cue banane wale se tay hota hai, chalane wale se nahi.
- Naam run ke waqt padha jaata hai, kyunki wo badal sakta hai.

> **Note:** strict mode mein method ki seedhi call par `this` `undefined` hota hai.

## Hal tak pahuncho

### Example 1: doosre actor ko diya gaya cue

Maano B ka naam anu hai. `B.cue("lights")` `this` = B ke saath chalta hai aur arrow return karta hai. A us arrow ko `"on"` ke saath chalata hai. Arrow A ko nahi dekhta: wo apne aas paas wala `this` dekhta hai, jo abhi bhi B hai, isliye `anu 1+1: lights on` print hota hai. B ka naam devi rakho aur phir chalao: line `devi` se shuru hoti hai.

**Kyun ye example?** ek hi function dono rules dikhata hai, kaun matlab hai aur naam kab padha jaata hai.

### Brute force

Method mein `const self = this` aur `const words = first` likho aur ek normal function return karo jo inhe use kare. Ye sahi hai aur cost wahi hai; arrow bas yahi kaam extra variable ke bina karta hai.

### Optimal

`cue` normal function hona chahiye, taaki `this` dot se pehle wala actor ho. Andar arrow return karo: uska apna `this` nahi hota, wo method wala use karta hai. Dono lists rest parameters se lo aur har run par unhe nayi array mein spread karo, taaki saved words kabhi na badlein. Ek run ki cost words ki ginti jitni hai.

## Code likho

Input padho, `cue` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * w) hai aur extra space O(q * w) hai.

Aam galti: normal function return karna, jo `this` call karne wale se leta hai, ya cue banate waqt hi naam copy kar lena.

**Normal function poochta hai kisne call kiya; arrow yaad rakhta hai ki wo kahan likha gaya tha.**

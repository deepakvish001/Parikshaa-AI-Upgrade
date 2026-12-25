## Samasya

**Route ke do sire aise chuno ki jo locations koi route use kar sakta hai unki keemat sabse zyada ho.**

```text
Input           Output
7 7             19
4 2 3 9 1 6 2
1 2
2 3
3 1
3 4
3 5
5 6
3 7
```

Sire 4 aur 6 hon to route 4, 3, 5, 6 jata hai, jo 19 hai. Koi doosri jodi isse behtar nahi.

## Samasya samjho

- Khuli matlab kam se kam ek bina repeat wala route use karta hai, har route nahi.
- `A` aur `B` tumhari marzi ke hain.
- Total 5 billion tak ja sakta hai, isliye 64-bit integers lo.

> **Note:** Jis sadak ka aage koi loop nahi, wo do locations wala ek hissa hai.

## Hal tak pahuncho

### Example 1: ek location share karne wale do loops

Loops 1-2-3 aur 3-4-5 location 3 share karte hain, saari values 1. A = 1 aur B = 4 chuno. Pehle loop me 1, 2, 3 ja sakte ho aur doosre me 3, 5, 4, to paanchon khuli hain. Total 5 hai, aur location 3 ek hi baar gini gayi.

**Kyun ye example?** Isse dikhta hai ki poora loop khul jata hai aur shared location do baar nahi ginni.

### Brute force

Har start se saare bina repeat wale routes chalo aur har end ke liye locations jama karo. Routes ki ginti exponential badhti hai, to ye sirf das ke aaspaas locations tak chalta hai.

### Optimal

Ek biconnected block ke andar, kisi bhi do alag entry aur exit ke liye aur kisi teesri location ke liye, koi route use dekh leta hai. To A se B ka route theek block-cut tree ke A se B path wale blocks use kar sakta hai. Block ko uski values ka sum do aur cut location ko uski value ka minus. Ab jawab sabse bhaari path hai, jo blocks par khatam hota hai. Weights dono sign ke hain, isliye DP lagao, do baar sabse door dhoondhne wali trick nahi. Low-link se blocks milte hain: `p` ka child `x` naya block shuru karta hai jab `low[x] >= tin[p]`. Vertices ko ulte entry order me lo, har block apna sum aur do best aage ke raaste rakhta hai, aur har location apna sabse achha neeche wala block.

## Code likho

Input padho, `bestShoot` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:best-two-ends-for-shoot-route-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: sirf ek block ke andar ke branches jodna aur shared location par milne wale do blocks ko bhool jaana.

**Koi simple path vertex ko tabhi use karta hai jab uska block block-cut tree ke path par ho.**

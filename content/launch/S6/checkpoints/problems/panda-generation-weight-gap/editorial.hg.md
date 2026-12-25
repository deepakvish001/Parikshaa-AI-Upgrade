## Samasya

**Wo generation batao jiske sabse bhaari aur sabse halke panda me sabse zyada farak hai.**

```text
Input               Output
6                   2 50
50 40 90 60 65 70
1 1 2 2 3
```

Panda 1 generation 1 hai. Panda 2 aur 3 generation 2 me hain, weights 40 aur 90. Panda 4, 5 aur 6 generation 3 me hain. Gaps 0, 50 aur 10 hain.

## Samasya samjho

- `parent[i]` panda `i` ka ek parent hai; panda 1 ka koi nahi.
- Generation, panda 1 se doori plus ek hai.
- Ek panda wali generation ka gap 0 hai.

> **Note:** Parents ke number chhote hain, to panda par pahunchne tak uska parent ho chuka hota hai. Queue ki zaroorat nahi.

## Hal tak pahuncho

### Example 1: ek chhoti family

4 pandas lo jinke weights 5, 2, 8, 6 aur parents 1, 1, 2 hain. Generation 1 me sirf panda 1 hai. Panda 2 aur 3 generation 2 banate hain, gap 6. Panda 4 generation 3 me akela hai. Jawab generation 2, gap 6.

**Kyun ye example?** Isse dikhta hai ki har generation ke sirf do aakhri weights kaam ke hain, poori list nahi.

### Brute force

Har panda se upar chalkar generation pata karo, phir har generation ke liye saare pandas dobara padho. 50000 pandas ki ek lambi line me ye arabon steps hain.

### Optimal

`gen[i] = gen[parent[i]] + 1` rakho. Us generation ka sabse halka aur bhaari weight update karo. Aakhir me pehli generation se chalo aur best ko tabhi badlo jab gap strictly bada ho.

## Code likho

Input padho, `widestGeneration` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:panda-generation-weight-gap-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: nayi generation ka sabse halka weight 0 se shuru karna. Tab gap galat aata hai. Pehle dikhe weight se shuru karo.

**Depth se group banao aur har group ke liye sirf wahi rakho jo jawab ko chahiye.**

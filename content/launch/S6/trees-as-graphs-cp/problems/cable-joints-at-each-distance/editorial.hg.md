## Samasya

**Substation se 0, 1, 2 aur zyada cable tukdon ki doori par kitne joints hain, gino.**

```text
Input   Output
6 2     1 2 3
1 2
2 3
3 4
3 5
1 6
```

Substation joint 2 hai. Uski cables 1 aur 3 tak jaati hain. Ek kadam aage joint 1 se joint 6, aur joint 3 se joints 4 aur 5 hain.

## Samasya samjho

- Doori cable tukdon me gini jaati hai, metres me nahi.
- Shuruati joint `s` hai, jo har test me badalta hai.
- Saare counts ka jod `n` hai.

> **Note:** Har joint tak ek hi raasta hai, to uski ring tay hai.

## Hal tak pahuncho

### Example 1: do kadam baad ek fork

5 joints lo jinki cables 1-2, 2-3, 3-4, 3-5 hain aur substation joint 1 par. Joint 2 ring 1 me, joint 3 ring 2 me, aur joints 4 aur 5 ring 3 me. Jawab `1 1 1 2` hai.

**Kyun ye example?** Ring pehle ek line me badhti hai aur phir do joints rakhti hai, to dono case dikhte hain.

### Brute force

Har ring number ke liye baari baari saari cables dekho aur agli ring mark karo. Lambi seedhi cable me har joint ke liye ek sweep lagta hai, lagbhag n square steps.

### Optimal

Network ko `s` par root karo. Joints ko breadth-first order me visit karo, to parent hamesha children se pehle aata hai. `ring[child] = ring[parent] + 1` rakho aur us ring ka count badhao.

## Code likho

Input padho, `ringSizes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cable-joints-at-each-distance-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: aadat se joint 1 par root karna.

**Depth tumhare chune hue root se napi jaati hai, to root sawaal dekh kar chuno.**

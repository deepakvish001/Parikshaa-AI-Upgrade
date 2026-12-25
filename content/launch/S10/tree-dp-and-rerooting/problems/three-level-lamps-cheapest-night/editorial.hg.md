## Samasya

**Har knob kitni baar ghumana hai chuno taaki har lamp level 0 par aaye, sabse kam kharche me.**

```text
Input   Output
2       6
1 1
5 3
1 2
```

Do gaon me har turn dono lamp par lagta hai. Dono 1 par hain, to kul do turns chahiye, aur sasta knob unhe karta hai.

## Samasya samjho

- Knob apna lamp aur padosiyon ke lamp badalta hai.
- Turns ka order matter nahi karta, aur teen turns zero turns ke barabar hain.
- Kuch shuruaati levels kabhi saaf nahi ho sakte.

> **Note:** Gaon `v` ke lamp ke liye uska level aur `v`, uske parent aur children ke turns ka sum 3 ka multiple hona chahiye.

## Hal tak pahuncho

### Example 1: teen ki line

Levels 2, 2, 2 aur costs 100, 1, 100 wali line lo. Beech ke knob ka ek turn teeno lamp ko 0 kar deta hai, kharcha 1. Sire wale knobs 100-100 ke padte.

**Kyun ye example?** Isse dikhta hai ki ek gaon kai lamp theek kar sakta hai, isliye lamps ko ek ek karke nahi sambhal sakte.

### Brute force

Har knob ke liye 0, 1 ya 2 turns aazmao. Ye `3^n` cases hain, 30000 gaon ke liye namumkin.

### Optimal

Gaon 1 par root karo. `v` ke lamp me sirf `v`, uska parent aur uske children aate hain. To `v` aur parent ke turns fix karo. Tab children ka sum modulo 3 ek hi ho sakta hai. Har child ka har turn-ginti ke liye best kharcha pata hai, `v` ke turns diye hue. Children ko ek ek karke teen entries wale array me milao: har remainder tak pahunchne ka sabse sasta tareeka. `v` ki equation zaroori entry chun leti hai. Root ka parent nahi, to uske parent turns 0 hain.

## Code likho

Input padho, `cheapestNight` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:three-level-lamps-cheapest-nig-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: har child ko uski apni sabse sasti turn-ginti lene dena. Children ko milkar chunna padta hai, kyunki parent ko sirf unka sum dikhta hai.

**Jab rule vertex ko saare padosiyon se jode, to parent ki choice state me rakho aur children par knapsack karo.**

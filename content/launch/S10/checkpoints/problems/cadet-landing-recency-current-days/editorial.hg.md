## Samasya

**Gino ki kitne dino par pichhle `w` dino me kam se kam `k` landings hain.**

```text
Input      Output
4 2 5      5
7 2 4 14
```

Sort karne ke baad din 2, 4, 7, 14 hain. Jodi 2 aur 4 se days 4 se 6, jodi 4 aur 7 se days 7 aur 8, aur aakhri jodi se kuch nahi, to 5 din.

## Samasya samjho

- Day `x` ki landing day `x` se day `x + w - 1` tak taaza rehti hai.
- Din kisi bhi order me ho sakte hain, aur ek din par kai landings ho sakti hain.
- Aakhri landing ke baad wale din bhi gine jaate hain.

> **Note:** Din ek billion tak jaate hain, isliye dino ke stretches par kaam karna hai, ek-ek din par kabhi nahi.

## Hal tak pahuncho

### Example 1: do overlap karne wale groups

`k = 2`, `w = 6` aur sorted din 1, 3, 5 lo. Pehli do landings day 3 se 6 tak dono taaza hain. Agli do day 5 se 8 tak. Dono stretches me day 5 aur 6 common hain, isliye jawab 6 hai, day 3 se day 8, na ki 8.

**Kyun ye example?** Do stretches overlap karte hain, to seedha jodne se galat total aata hai. Isse ye bhi dikhta hai ki stretch ka end group ki purani landing se aata hai.

### Brute force

Day 1 se har din try karo aur uski window me landings gino. Din ek billion ke paas aur 80000 landings ho to ye khatam hi nahi hota.

### Optimal

Din sort karo. Wo day `d` par current tabhi hai jab koi `k` padosi landings saari `d` par taaza hon. Place `i` se shuru hone wala group `days[i+k-1]` se `days[i] + w - 1` tak taaza hai. `i` badhne par start aur end sirf aage jaate hain. To aakhri gina hua din yaad rakho, naya stretch uske baad se shuru karo, aur khaali na ho to uski length jodo.

## Code likho

Input padho, `currentDays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cadet-landing-recency-current-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: stretch ka pehle se gina hua hissa chhodna bhool jaana, ya use `days[i] + w` par khatam karna.

**k events ke har group ko time ka stretch banao, phir stretches jodo.**

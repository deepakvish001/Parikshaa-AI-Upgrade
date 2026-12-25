## Samasya

**Badalti cables wale tree paths par ceiling aur floor ke saath signals ko follow karo.**

```text
Input     Output
4 3 10    4
1 2 2     -1
-6 5 -3
2 3 4 2
1 4 -12
2 3 4 2
```

Pehla signal 7 aur phir 4 paata hai. Doosri cable -12 hone ke baad wahi safar 0 se neeche girta hai.

## Samasya samjho

- Ceiling aur floor ki wajah se cables ka kram matter karta hai.
- Kho gaya signal baad ke boost se wapas nahi aata.
- Ek badlav sirf ek cable ko chhoota hai.

> **Note:** Path `u` se common ancestor tak chadhta hai aur phir utarta hai, isliye chain ki dono directions chahiye.

## Hal tak pahuncho

### Example 1: beech me katna

`C = 10`, shuruat 9 aur effects 5 phir -7 lo. Pehli cable ke baad strength 10 par kat-ti hai, to ant 3 hai. Sirf sum -2 se 7 aata. Is tukde ke liye `S = -2`, `lo = -2`, `hi = 5`, aur `min(9 - 2, 10 - 2 - 5)` 3 deta hai.

**Kyun ye example?** Isse dikhta hai ki sirf total kaafi nahi, sabse ooncha running sum bhi chahiye.

### Brute force

Path ko ek ek cable chalo. 20000 requests wali lambi line me karib 400 million steps lagte hain.

### Optimal

Har tukde ke liye `S`, `lo`, `hi` aur kisi pehle running sum se baad wale tak ki sabse badi giravat rakho. Shuruat `x` tabhi bachti hai jab `x + lo >= 0` aur giravat `C` se badi na ho, aur tab ant `min(x + S, C + S - hi)` hai. Do tukde constant time me judte hain. Dishes ko heavy chains se number do, neeche jaane aur upar chadhne ke liye alag segment tree rakho, aur `x` ko safar ke kram me tukdon se guzaro.

## Code likho

Input padho, `sendSignals` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:signal-through-the-cable-tree-run]]

Time complexity O((n + q · log n) · log n) hai aur extra space O(n) hai.

Aam galti: path ka upar wala hissa neeche wale summary se padhna.

**Jab tukda symmetric na ho, to dono directions ka saar rakho.**

## Samasya

**Sabse zyada eentein pakane ke liye bhattiyan jalao, jahan har jalti bhatti ka zyada se zyada ek jalta neighbour ho.**

```text
Input       Output
5           24
2 7 7 5 5
1 1 2 3
```

Paanchon bhattiyan ek line banati hain: 4, 2, 1, 3, 5. Bhatti 1 thandi chhodne se do alag jalte jode ban jate hain, 24 eentein.

## Samasya samjho

- Neighbours wo bhattiyan hain jinke beech seedha raasta hai.
- Niyam sirf jalti bhattiyon par hai. Thandi bhatti ke kitne bhi jalte neighbours ho sakte hain.
- Jalti bhattiyan jode bana sakti hain, par teen ka group kabhi nahi.

> **Note:** Yahan do neighbours jalana allowed hai, to sirf na chhoone wali bhattiyan chunne se eentein kam hoti hain.

## Hal tak pahuncho

### Example 1: chaar bhattiyon ki line

3, 4, 4, 3 eenton wali line lo. Chaaron nahi jal sakti, kyunki beech ki bhatti do aag ko chhooti. Bhatti 1, 2 aur 4 se 10 milta hai. Bhatti 2 aur 3 se sirf 8. To jawab 10 hai.

**Kyun ye example?** Best choice me ek sire par joda aur doosre par akeli bhatti hai.

### Brute force

Bhattiyon ka har set aazmao aur jalte neighbours gino. 100000 bhattiyon ke liye ye namumkin hai.

### Optimal

Har bhatti ke subtree ke teen totals rakho: off, alone (jali, koi jalta child nahi) aur pair (jali, ek jalta child). Off parent child ke teeno me se sabse bada leta hai. Jala parent jiska koi jalta child nahi, sirf off children leta hai. Pair banne ke liye wo theek ek child alone state me leta hai, baaki sab off. To child milate waqt: pair = max(pair + off[child], alone + alone[child]). Bhatti n se bhatti 2 tak bharo.

## Code likho

Input padho, `mostBricks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:brick-kilns-one-lit-neighbour-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: jalte parent ko aise child se jodna jiska pehle se ek jalta child hai. Tab us child ke do jalte neighbours ho jate hain.

**Jab niyam gine hue neighbours allow kare, to state batata hai ki kitne use ho chuke.**

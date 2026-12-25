## Samasya

**Har opening ke liye batao ki jiski baari hai wo jeetta, haarta ya draw karta hai, aur kitni strikes me.**

```text
Input   Output
2 4 5   LOSE 5
aa      WIN 2
aba     WIN 4
abb     LOSE 3
bbb     LOSE 1
-
a
b
bb
ab
```

Sample 1 me dhun `ab` par jiski baari hai wo haar chuka, kyunki dono ghantiyan phrase poora karti hain. Aisi positions se ulta chalkar baaki jawab milte hain, khali dhun ke `LOSE 5` tak.

## Samasya samjho

- Banned phrase sirf lagataar letters me gina jata hai.
- Phrase poora karne wala haarta hai.
- Aage ka khel dhun ke sirf us sabse lambe aakhri hisse par nirbhar hai jo kisi phrase ki shuruaat hai.

> **Note:** Dhun ki lambai ki koi had nahi, par alag futures zyada se zyada phrases ki kul lambai plus ek hain.

## Hal tak pahuncho

### Example 1: do ghantiyan, do chhote phrases

`b` aur `aaa` ban karo. `b` bajate hi haar hai, to sirf `a` bajta hai. Khali dhun se pehla player `a` bajata hai aur rival bhi `a`. Ab dono ghantiyan phrase poora karti hain, to haarne wali strike pehle player ki hai. Wo 3 number ki hai, isliye khali dhun `LOSE 3` hai.

**Kyun ye example?** Isse dikhta hai ki turant haarne wali strike jeetne wale ka choice nahi hoti, aur majboor lines lambi ho sakti hain.

### Brute force

Saare phrases ki shuruaaten rakho aur lambai 1, 2, 3 ke liye baar-baar un par ghoomo. 60000 strikes ki majboor line me 60000 states par 60000 sweeps lagte hain, bahut slow.

### Optimal

Fail links wala automaton banao aur har wo node mark karo jiske aakhir me banned phrase hai. Wahan pichhla mover haar chuka hai, to jiski baari hai wo jeet chuka. Ulta chalo: jis node se haarne wale node ka move hai wo jeetta hai; jiske saare moves jeetne wale nodes par jate hain wo haarta hai, unme se aakhri ke ek strike baad. Queue ke kram me chalo taaki lambai sahi aaye. Phir har opening chalao.

## Code likho

Input padho, `bellDuel` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:apprentices-forbidden-bell-tun-run]]

Time complexity O(k · P + total opening length), P is the total length of the phrases hai aur extra space O(k · P) hai.

Aam galti: Memo ke saath depth first search karna. Graph me cycles hain, to khula node galat value pata hai.

**Cycles wale graph par games ko end se ulta solve karte hain.**

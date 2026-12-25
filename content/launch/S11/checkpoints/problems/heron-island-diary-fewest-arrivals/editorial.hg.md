## Samasya

**Diary me fit hone wali saari lists me badhav ka sabse chhota jod nikalo.**

```text
Input   Output
5 3 5   3
9 9
0 10
8 8
0 3
6 7
```

Count 9 par reh sakta hai, phir 8 aur phir 3 tak girta hai. Aakhri din 6 chahiye, to 3 ka ek badhav dena padta hai.

## Samasya samjho

- `l[i]` aur `r[i]` day `i` ke count ki hadd hain.
- `x` ek badhav ki limit hai aur `y` ek ghatav ki.
- Jawab me sirf badhav judta hai.

> **Note:** Sirf aaj ka range kaafi nahi hai, kyunki aage ke din bhi aaj ko bandhte hain.

## Hal tak pahuncho

### Example 1: der se aane wali maang

x = 2, y = 2 aur chaar din ke ranges 0 se 0, 0 se 9, 0 se 9 aur 6 se 6 lo. Peeche se dekho to day 3 kam se kam 4, day 2 kam se kam 2 aur day 1 kam se kam 0 hona chahiye. To counts 0, 2, 4, 6 hain aur arrivals 6.

**Kyun ye example?** Pehle teen ranges khule lagte hain, par aakhri din tay karta hai ki unhe kya karna hoga.

### Brute force

Har din ke har possible count ke liye best arrivals rakho aur padosi dino ke saare pairs try karo. Counts ek billion tak jaate hain, to ye namumkin hai.

### Optimal

Peeche se har din ke achhe counts nikalo, yaani jinse diary poori ho sakti hai. Wo ek range hote hain: neeche ka sira agle neeche wale se `x` kam tak, upar ka sira agle upar wale se `y` zyada tak. Koi range khali ho to -1. Warna pehle range ke top se shuru karo, kyunki upar hone se nuksaan nahi. Har agle din count achha ho to rakho, warna range ke paas wale sire par le jao. Is tarah ka har badhav majboori hai.

## Code likho

Input padho, `fewestArrivals` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:heron-island-diary-fewest-arri-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sirf aage chalna aur count ko aaj ke range me clamp karna.

**Pehle jaano kya possible bachta hai, phir aalsi bano.**

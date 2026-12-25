## Samasya

**Badalti values wale tree par capped battery ko path par chalao aur aakhri charge ya maut ki jagah batao.**

```text
Input         Output
5 4           0
2 4 -5 3 -1   -3
1 2           5
2 3
2 4
4 5
2 1 3 5 1
2 3 1 5 1
1 3 -2
2 1 5 6 6
```

Sample 1 me pehle probe ka charge satellite 2 par cap se kat jaata hai, aur wo satellite 3 par theek utna hi lekar pahunchta hai jitna chaahiye.

## Samasya samjho

- Raaste ke dono siron par dock hota hai.
- Cap har satellite par lagta hai, sirf aakhir me nahi.
- Marne ke liye charge 0 se kam hona chahiye.

> **Note:** Har sawaal ki apni capacity aur start hai, to rakha hua tukda sab ke liye jawab de. Running totals `P_i` lo to step i ke baad charge, pehle ke j par `min(s + P_i, c + P_i - P_j)` hai.

## Hal tak pahuncho

### Example 1: cap ka asar

Changes 4 phir -5, capacity 3 aur start 1: charge 3 hota hai, phir probe marta hai. Cap na hota to 0 par pahunchta.

**Kyun ye example?** Battery chhoti ho to wahi total alag kismat deta hai.

### Brute force

Raasta nikaalo aur ek ek satellite par dock karo. Ek raaste me 18000 satellites ho sakte hain aur sawaal bhi 18000 hain.

### Optimal

Step i par charge negative tab hai jab `s + P_i < 0` ho ya koi pehla `P_j - P_i > c` ho. To tukde ko total, sabse neecha total, sabse ooncha total aur sabse badi girawat chaahiye, aur do tukde constant time me judte hain, pehle se doosre me jaane wali girawat samet. Heavy-light decomposition raaste ko ranges me kaatta hai; upar ki taraf safar ke liye numbers ki doosri copy rakho. Segment tree nodes ko safar ke order me dekho. Pehle unsafe node me neeche utro, pehla child safe ho to use lekar aage badho. Badlav ek leaf aur uske ancestors update karta hai.

## Code likho

Input padho, `fly_probes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:probe-hopping-with-capped-batt-run]]

Time complexity O((n + ops · log n) · log n) hai aur extra space O(n) hai.

Aam galti: sirf ek direction rakhna, ya cap ko har tukde par ek baar lagana.

**Prefix ke extremes aur sabse badi girawat rakho to clamped walks jud jaate hain.**

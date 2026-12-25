## Samasya

**Har kuen ke liye tay karo ki wo seedhiyon wali wall ke andar hai, us par hai, ya bahar.**

```text
Input   Output
8 6     IN
0 0     OUT
10 0    IN
10 8    IN
7 8     ON
7 3     OUT
3 3
3 8
0 8
1 5
5 5
5 2
8 6
5 3
12 1
```

(5, 5) khaanche me hai: usse north jaane par koi wall nahi milti, to wo bahar hai. (5, 2) ko ek wall milti hai, khaanche ka farsh, to wo andar hai.

## Samasya samjho

- Saari walls east-west ya north-south hain.
- Posts clockwise ya counter-clockwise dono ho sakte hain.
- `ON` ko `IN` aur `OUT` par pehle rakha jaata hai.

> **Note:** 20000 walls aur 20000 kuon par har kuen ke liye har wall check karna bahut slow hai.

## Hal tak pahuncho

### Example 1: corner se guzarti ray

Plus ke nishaan jaisi shape me north jaati ray theek corners se guzar sakti hai. East-west wall tabhi gino jab kuen ka x uske west sire par ya beech me ho, east sire par kabhi nahi. Tab ek x par milne wali do walls mil kar ek hi baar ginti hain.

**Kyun ye example?** Isse dikhta hai ki walls ke siron ke liye pakka niyam chahiye.

### Brute force

Har kuen ke liye saari walls dekho. Ye 40 crore checks hain, bahut slow.

### Optimal

Pehle wall par pade kuen dhoondho: har y line ke east-west tukde aur har x line ke north-south tukde sorted rakho aur binary search karo. Baaki kuon ke liye north wali ray se kati walls ki parity faisla karti hai. Kuon ko west se east sweep karo. Sweep wall ke west sire par pahunche to use jodo, east sire par hatao, us x ke kuon ka jawab dene se pehle. y values par Fenwick tree kuen ke upar ki active walls ginta hai. Odd matlab andar.

## Code likho

Input padho, `placeWells` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:wells-inside-stepped-estate-run]]

Time complexity O((n + q) log n) hai aur extra space O(n + q) hai.

Aam galti: wall ke dono sire ginna, ya ON case me sirf corners check karna.

**Bahut points ka ray test sweep order me kiya gaya range count hai.**

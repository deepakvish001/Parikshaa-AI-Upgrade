## Samasya

**k students chuno jinme kam se kam m seniors hon aur heights ka antar sabse kam ho.**

```text
Input                     Output
6 3 2                     4
157 150 160 151 156 158
JSSJSJ
```

Team 156, 157, 160 seniors 156 aur 160 rakhti hai aur height 158 wale junior ko chhod deti hai.

## Samasya samjho

- Team me theek `k` students hain.
- Unme kam se kam `m` seniors hain; `m` 0 ho sakta hai.
- Score sirf sabse lambi aur sabse chhoti height se banta hai.

> **Note:** Chune hue students ka sorted kram me paas paas hona zaroori nahi.

## Hal tak pahuncho

### Example 1: door wala senior

Sorted students 10S, 11J, 12J, 15S hain, `k = 3` aur `m = 2`. 10 se doosra senior 15 hai, to antar 5. 11 se ek hi senior bachta hai.

**Kyun ye example?** Koi teen padosi do seniors nahi rakhte, phir bhi team ban jaati hai.

### Brute force

`k` students ki har team try karo. Ye sirf bahut chhote group ke liye hai.

### Optimal

Height se sort karo aur sabse chhota dancer tay karo. Sabse lambi position `right` tab chalti hai jab wahan tak kam se kam `k` students aur `m` seniors hon, kyunki tab team usi ke andar se chun sakte hain. To best `right` hai `low + k - 1` aur `low` se `m`-th senior ki position me se bada wala. Senior positions ki list par ek pointer rakho; wo sirf aage badhta hai.

## Code likho

Input padho, `smallestGap` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fest-dance-team-with-seniors-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: theek `k` students ki window sarkana aur kam seniors hone par use reject kar dena.

**Poochho ki range kahan tak jaani chahiye, ye nahi ki kaunse padosi lene hain.**

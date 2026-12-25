## Samasya

**Rooms ke har pair ke liye wo din batao jab band hote doors unhe pehli baar alag karte hain.**

```text
Input     Output
4 4 3 3   2 3 -1
1 2
2 3
1 3
3 4
1 2
1 3
3 4
```

Ulta padho to door 3-4 shuru se khula hai, phir doors 1-3, 2-3 aur 1-2 days 3, 2 aur 1 ke saath wapas aate hain. Room 2 baaki rooms se day 2 wale door se judta hai, to pair (1, 2) ka jawab 2 hai.

## Samasya samjho

- Door `i`, day `j` ke baad tabhi khula hai jab `j < i` ho, ya `i > d`.
- Pair ek baar toot-ta hai aur phir kabhi nahi judta.
- `0` aur `-1` do siray hain: kabhi linked nahi, ya ab bhi linked.

> **Note:** Union find se delete karna mushkil hai. Add karna aasaan hai, aur dinon ka kram pehle se pata hai.

## Hal tak pahuncho

### Example 1: chaar rooms ki line

Rooms 1-2-3-4 ek line me hain, teeno doors baayen se daayen band hote hain. Ulta chalke 3-4 day 3 ke saath judta hai, phir 2-3 day 2 ke saath, phir 1-2 day 1 ke saath. Room 2 se room 4 ke path par days 2 aur 3 hain, to pair day 2 par toot-ta hai. 1 se 4 ke path par day 1 bhi hai.

**Kyun ye example?** Isse dikhta hai ki raaste ka sabse pehle band hone wala door faisla karta hai, sabse baad wala nahi.

### Brute force

Har din groups dobara banao aur har pair check karo. 30000 din aur 60000 rooms aur doors ke saath ye karib 2 billion steps hai.

### Optimal

Doors ko `m` se `1` tak jodo. Jo door do groups ko milata hai wo ek link banata hai, jis par uska din likha jaata hai, ya `d+1` agar wo kabhi band nahi hota. Size se jodo aur compress kabhi mat karo, to har path chhota rehta hai. Forest har do rooms ke beech sabse der tak tikne wala raasta rakhta hai: us par sabse chhota stamp hi unke alag hone ka din hai. Path par chalne ke liye chhote group size wale sire ko upar le jao jab tak dono mil na jaayen. Agar wo root ho, to wo kabhi linked nahi the.

## Code likho

Input padho, `partDays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:the-day-two-file-rooms-part-run]]

Time complexity O((n + m + k) log n) hai aur extra space O(n + m + k) hai.

Aam galti: path compression lagana. Isse links hat jaate hain, aur unke saath din bhi.

**Jo union find compress nahi karta, uska forest yaad rakhta hai ki kya kab juda.**

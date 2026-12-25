## Samasya

**Start hours ki wo lists gino jinme har hour apni window me ho aur padosi kam se kam g door hon.**

```text
Input   Output
3 5 2   14
1 3
2 5
1 4
```

Paper 1 par 1, 2 ya 3 ho sakta hai. Paper 2 ke har hour par sirf wahi pichhle hours ginte hain jo kam se kam 2 door hain. Rows ko paper 3 tak le jaane par 14 aata hai.

## Samasya samjho

- `lo[i]` se `hi[i]` paper `i` ki window hai.
- Exactly `g` ka farak allowed hai.
- `g = 0` ho to window ke andar har choice allowed hai.

> **Note:** Dono taraf maayne rakhti hain: agla paper pehle ya baad ke hour par ho sakta hai.

## Hal tak pahuncho

### Example 1: 2 ke gap wale do papers

Paper 1 ke hours 1 se 4 aur paper 2 ke hours 2 se 3 lo, g = 2. Paper 2 ka hour 2 sirf hour 4 ke baad aa sakta hai, to 1 tareeka. Hour 3 sirf hour 1 ke baad, to 1 tareeka. Jawab 2 hai.

**Kyun ye example?** Isse dikhta hai ki allowed pichhle hours dono taraf ho sakte hain, aur beech wala block mana hai.

### Brute force

Har paper aur har hour ke liye pichhle paper ke har hour ko dekho aur door wali ginti jodo. 1000 papers aur 1000 hours par ye karib ek billion steps hai.

### Optimal

`ways[x]` wo timetables hain jo hour `x` par khatam hote hain. Agli row me `x` purani row ka sab kuch leta hai, sirf `x - g + 1` se `x + g - 1` tak ke hours chhod kar. Ye ek lagaataar block hai, to prefix sums ek ghatav me de dete hain. Block ko 1 aur `h` par kaato. `g` 0 ho to block khaali hai, kuch mat ghatao. Sirf aakhri row rakho, aur modulo ke baad results ko non-negative rakho.

## Code likho

Input padho, `countTimetables` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:exam-start-hours-far-apart-run]]

Time complexity O(n · h) hai aur extra space O(h) hai.

Aam galti: ye bhoolna ki modulo ke baad ka farak C++ ya Java me negative ho sakta hai, aur `g` 0 hone par bhi block formula lagana.

**Transition ek block chhod kar sab leta ho, to wo block prefix sums se ghatao.**

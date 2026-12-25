## Samasya

**Har hafte ek paudhe ko promise wali height par fix karo, hedge ko sabse kam cost me shape do, aur saare costs jodo.**

```text
Input   Output
3 2     10
3 1 6
2 4 5
```

Teen hafton ka cost 4, 3 aur 3 hai, to total 10 hai.

## Samasya samjho

- Bagal wala paudha 0 se `step` cm tak badh sakta hai.
- Har hafta purani hedge se shuru hota hai, isliye hafte ek doosre par depend nahi karte.
- 0 se neeche ki heights kabhi sasti nahi hoti, isliye us rule se kuch nahi badalta.

> **Note:** Fix kiya hua paudha hedge ko do hisson me kaatta hai jo ek doosre par asar nahi daalte.

## Hal tak pahuncho

### Example 1: promise se pehle ka hissa

Promise wale paudhe se pehle heights 4 aur 6 hain, aur `step` 1 hai. Sabse sasta pair 4 aur 5 hai, ya 5 aur 6, cost 1. Tab agla paudha 5, 6 ya 7 free me ho sakta hai. 9 ka promise kam se kam 8 aur 7 maangta hai, jiska cost 2 + 3 = 5 hai.

**Kyun ye example?** Sabse kam cost 1 hai, par promise ke liye 4 aur lagte hain. Ye extra hissa 7 par do bend points se aata hai, har ek 9 se 2 door.

### Brute force

Har hafte hedge ko dobara shape do. 70000 hafte aur 70000 paudhon par ye 5 billion steps hain, perfect heap ke saath bhi.

### Optimal

Paudhe `i` se pehle ka cost ek convex function hai: uski sabse chhoti value plus promise ki galat side wale bend points ki dooriyan. Do heaps ko hedge par ek baar chalao aur log karo kya aata aur jaata hai. Right points ko lazy shift ke bina store karo, taaki har ek ki jagah fix rahe. Ab saari jagah sort karo aur log ko count aur sum wale Fenwick trees par dobara chalao. `i` ke baad wala hissa ulti aur negate ki hui hedge par wahi kaam hai.

## Code likho

Input padho, `totalTrim` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tea-hedge-weekly-promise-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: dono hisson ke sirf sabse kam costs jodna. Ye tabhi sahi hai jab promise dono heaps ke beech ho.

**Do heaps ko poora function pata hai, sirf uska lowest point nahi.**

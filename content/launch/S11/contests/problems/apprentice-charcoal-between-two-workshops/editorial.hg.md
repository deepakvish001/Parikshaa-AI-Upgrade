## Samasya

**Workshops ke ordered pairs gino jinke walk me koyla kabhi 0 se neeche na jaye.**

```text
Input    Output
4 2      7
1 2 -3
2 3 4
2 4 -1
```

Sample 1 me 7 good trips hain. Workshop 1 se koi trip shuru nahi ho sakti, aur 4 se 1 tak nahi pahunch sakte.

## Samasya samjho

- Pair ka order matter karta hai.
- Har gali ke baad check hota hai, sirf end me nahi.
- Zero koyla allowed hai.

> **Note:** Gali dono taraf se same badlav karti hai, par path ke dips direction par nirbhar hain.

## Hal tak pahuncho

### Example 1: chhoti line dono taraf se

Ek line lo jiski galiyan +5 aur phir -3 hain, aur 0 se shuru karo. Aage chalne par 5 aur phir 2 milta hai, to good. Ulta chalne par turant -3, to nahi.

**Kyun ye example?** Isse dikhta hai ki ek path ki do directions do alag sawaal hain.

### Brute force

Har workshop se chalo. Bade tree par jahan kuch nahi rokta, ye 30000 guna 30000 steps hain.

### Optimal

Centroid par kaato aur usse guzarne wale paths gino. Centre se sum, sabse neecha aur sabse uncha prefix likho. Centre ki taraf chalne par sabse neecha point sum minus highest prefix hai. Pehla hissa tab theek hai jab h plus wo negative na ho, aur tab doosre hisse ka lowest prefix kam se kam minus h minus sum chahiye. Sort aur binary search karo, aur same branch wale pairs ghatao.

## Code likho

Input padho, `goodTrips` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:apprentice-charcoal-between-tw-run]]

Time complexity O(n log^2 n) hai aur extra space O(n) hai.

Aam galti: Aadhe path ki dono directions ke liye same minimum lena.

**Centre se guzarta path ek aadha ulta aur ek aadha seedha padha jata hai.**

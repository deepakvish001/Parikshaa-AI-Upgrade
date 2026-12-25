## Samasya

**Wo pehla paudha dhoondo jahan se sabse chhota anticlockwise ghoomna kam se kam k paudhon ko bhigoye.**

```text
Input   Output
4 2     1
5 0
4 4
0 3
-7 0
```

Do paudhe chahiye, to har start apne agle padosi tak ghoomta hai. Ghoomne 45, 45, 90 aur 180 degree hain. Paudhe 1 aur 2 ka least ghoomna same hai, to jawab 1 hai.

## Samasya samjho

- Ghoomna bilkul kisi paudhe se shuru hota hai aur sirf anticlockwise jaata hai.
- Shuru aur ant wale paudhon ko paani milta hai.
- Ek ray wale paudhe ek saath bheegte hain.

> **Note:** Sirf angle matter karta hai, doori nahi.

## Hal tak pahuncho

### Example 1: circle par chaar paudhe

Paudhe 0, 90, 100 aur 270 degree par rakho aur k = 2 lo. 0 se agla paudha 90 door hai, 90 se 10, 100 se 170, aur 270 se wapas 0 tak 90. Sabse kam 10 hai, 90 wale paudhe se.

**Kyun ye example?** Isse circle dikhta hai: aakhri start ghoom kar pehle paudhe par aata hai.

### Brute force

Har pehle paudhe ke liye har paudhe tak angle nikalo, sort karo aur k-va padho. 30000 paudhon par ye 90 crore angles hain.

### Optimal

Half plane aur cross product se paudhon ko angle ke kram me sort karo. Start se sabse chhota ghoomna us start aur circular kram me agle k - 1 paudhon ko leta hai, bas start apni direction ka pehla paudha (sabse chhote number wala) ho. Uska angle start aur end ka pair (dot, cross) hai. In pairs ko directions ki tarah hi compare karo. Products lagbhag 4 times 10^24 tak jaate hain, to 128-bit ya big integers lo.

## Code likho

Input padho, `bestFlower` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:sprinkler-smallest-turn-reache-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: angle ko do atan2 ke difference me rakhna. Circle me alag jagah ke do barabar ghoomne aakhri digit me alag ho sakte hain, aur do alag ghoomne barabar dikh sakte hain.

**Angle ek pair (dot, cross) hai, aur pairs exact compare hote hain.**

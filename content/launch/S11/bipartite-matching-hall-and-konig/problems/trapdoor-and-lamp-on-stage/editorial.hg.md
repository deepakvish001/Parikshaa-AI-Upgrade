## Samasya

**Aise dark aur light tiles gino jinhe hatane ke baad bhi farsh mats se dhak sake.**

```text
Input   Output
2 2     4
..
..
```

2 by 2 farsh par har dark aur har light tile ki side saanjhi hai, to 4 me se har chunav ke baad ek mat ki jagah bachti hai.

## Samasya samjho

- Kuch hatane se pehle farsh dhakne layak hona chahiye.
- Ek dark aur ek light tile hatti hai, kahin se bhi.
- Pair ek baar gina jaata hai: kaunsi dark, kaunsi light.

> **Note:** Har rang ki 20000 tak tiles hain, yaani karib 4 · 10^8 pairs. Ek ek karke nahi aazma sakte.

## Hal tak pahuncho

### Example 1: chaar tiles ki seedhi line

Line me tiles 1 se 4, dhakne ka tareeka 1-2 aur 3-4. Tiles 1 aur 4 hatao to 2-3 bachta hai, chalta hai. 3 aur 2 hatao to 1 aur 4 alag reh jaate hain, nahi chalta. Kul 4 me se 3 pairs chalte hain: mats ke beech ki chain ek hi taraf jaati hai.

**Kyun ye example?** Jawab symmetric nahi hai, aur holes hone par jude hue farsh se kaam nahi chalta.

### Brute force

Har pair hata kar matching dobara. Ye 4 · 10^8 matchings hain.

### Optimal

Ek covering lo. Mat i ki dark tile aur mat j ki light tile hatane se i ki light aur j ki dark tile akeli rehti hain. Farsh tabhi dobara dhakta hai jab alternating path unhe jode. Mats ka graph banao, edge u → v jab u ki dark tile v ki light tile ko chhoo rahi ho. Aisa path theek tab hota hai jab j se i pahunch ho, aur i = j hamesha chalta hai. To reachable ordered pairs gino: strongly connected components ko sikodo aur ulte topological kram me successors ke bitsets OR karo.

## Code likho

Input padho, `goodSpots` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:trapdoor-and-lamp-on-stage-run]]

Time complexity O(f · √f + f² / 64) hai aur extra space O(f² / 64) hai.

Aam galti: maan lena ki farsh ke ek hisse ki koi bhi dark aur light tile chalegi. Ye sirf khaas farshon par sach hai.

**Ek matching ke baad "repair ho sakta hai?" sirf reachability ka sawaal hai.**

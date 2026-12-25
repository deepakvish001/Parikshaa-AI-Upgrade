## Samasya

**Har naye route ke baad safe islands ka sabse bada total aur usse dene wale alag sets ki ginti nikaalo.**

```text
Input     Output
4 4       5 1
5 3 3 8   8 2
1 2       16 2
2 3       19 1
3 4
4 1
```

Routes 1-2, 2-3, 3-4 ek line banate hain, jo hamesha ek island chhodti hai, sabse sasta. Route 4-1 line ko ring bana deta hai, to koi island nahi chhootta aur score 19 hai.

## Samasya samjho

- Boat sirf apne route ke ek end ko cover karti hai.
- Island ko ek boat kaafi hai; zyada boats kuch nahi jodti.
- Ginti islands ke sets ki hai, boats ki jagah ki nahi.

> **Note:** Bina route wala island apna alag group hai, aur wahan wahi chhootta hai.

## Hal tak pahuncho

### Example 1: do chhote trees jo jud jaate hain

2 aur 6 keemat wale islands jude hain, aur 2 aur 9 wale bhi. Har tree ek 2 chhodta hai, ek-ek tareeka. Ab 6 aur 9 wale islands se dono trees jodo. Naya tree sirf ek island chhodta hai, aur usme 2 keemat wale do islands hain, to 2 sets. Score 19 minus 2, yaani 17.

**Kyun ye example?** Isse dikhta hai ki trees judne par nuksaan aur choices dono badalte hain.

### Brute force

Har route ke baad poore graph me groups dhoondo aur har ek check karo. 40000 routes par ye karib 10^9 steps hai.

### Optimal

`V` islands wala ek connected group lo. Usme kam se kam `V - 1` routes hain. Theek `V - 1` ho to tree hai: kisi bhi island ko root banao, har boat route ke neeche wale end ko do, sirf root chhootta hai. To best hai ek sabse chhota island chhodna, aur har sabse chhota island alag set deta hai. `V` ya zyada routes ho to cycle hai aur sab safe. Union-find me har group ke teen facts kaafi hain: sabse chhota khazana, uske islands ki ginti, aur cycle flag. Jawab hai total minus har tree ka ek minimum, aur ginti ka product. Purani ginti hatane ke liye modular inverse lagao.

## Code likho

Input padho, `patrolReport` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-patrol-boat-per-new-route-run]]

Time complexity O((n + m) · log P) hai aur extra space O(n) hai.

Aam galti: us route ko ignore karna jiske dono ends pehle se jude hain. Wahi route cycle banata hai aur aakhri island bachata hai.

**Edges jab ends chunte hain, to group zyada se zyada ek vertex khota hai, aur sirf tab jab wo tree ho.**

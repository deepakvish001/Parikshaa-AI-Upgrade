## Samasya

**Bahut athletes ke liye ek saath har attempt ke baad ki best jump banao aur gino ki wo kitni baar badhi.**

```text
Input             Output
1                 500 500 520 520
2 4               0 610 610 615
500 480 520 520   2 2
0 610 0 615
```

Pehle athlete ka board `500 500 520 520` hai, jo do baar badhta hai. Doosre ka board `0 610 610 615` hai, wo bhi do baar badhta hai.

## Samasya samjho

- Foul `0` hai, isliye wo best ko kabhi nahi hara sakta; uske liye alag code nahi chahiye.
- Har row ek athlete hai, isliye sab kuch `axis=1` par chalta hai.

> **Note:** barabar jump number ko bada nahi karti.

## Hal tak pahuncho

### Example 1: ek tie aur ek foul

Ek row lo `300 0 300 410`. Running maximum `300 300 300 410` hai. Aage `0` rakho aur differences lo: `300, 0, 0, 110`. Inme se do zero se upar hain, to athlete do baar improve hua.

**Kyun ye example?** doosra `300` aur foul dono board ko waisa hi chhodte hain.

### Brute force

Har athlete ke har attempt par loop ek best value aur ek counter rakhta hai. Sahi hai, par har cell par Python ke kai steps lagte hain.

### Optimal

`np.maximum` jaisa ufunc do input leta hai, isliye uske paas `accumulate` hai: wo values ko left se right jodta hai aur har beech ka answer rakhta hai. `axis=1` ke saath yahi board hai. Board kabhi neeche nahi jaata, isliye improvement padosi columns ke beech ka positive step hai. Pehle column ka koi padosi nahi; `prepend=0` wala `np.diff` use shuru ka `0` deta hai.

## Code likho

Input padho, `jump_board` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(a * k) hai aur extra space O(a * k) hai.

Aam galti: `axis=1` bhool jaana, kyunki `accumulate` by default columns mein neeche ki taraf chalta hai.

**`reduce` ufunc ka aakhri answer deta hai, `accumulate` raaste ka har answer.**

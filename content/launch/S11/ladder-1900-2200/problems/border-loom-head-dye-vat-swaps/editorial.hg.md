## Samasya

**Chune hue hisson ke liye head ka aakhri state batao, jab ki hisse recolour hote rehte hain.**

```text
Input       Output
4 4 2       0
1 0 0       1
0 1 1       0
RGBR
2 1 4 0
1 2 3 GRB
2 1 4 0
2 2 3 1
```

Red knots state palat-te hain. Red ki ginti 2 hai, phir 3, phir knots 2 se 3 me 1, to jawab 0, 1 aur 0.

## Samasya samjho

- Table head ka poora bartaav hai.
- Type `1` order border ko hamesha ke liye badalta hai.
- Type `2` order sirf padhta hai.

> **Note:** Recolouring ke baad hisse ka naya result sirf purane result se nahi nikal sakta, kyunki ab doosre knots red hain.

## Hal tak pahuncho

### Example 1: do aadhe hisse

Maan lo left hissa state 0 ko 2 par bhejta hai, aur right hissa 2 ko 1 par. To poora hissa 0 ko 1 par bhejta hai. Har start state ke liye yahi karna do maps ko jodna hai.

**Kyun ye example?** Isse dikhta hai ki akela state nahi, map store karte hain.

### Brute force

Ek ek knot recolour aur read karo. 30000 orders me har ek 30000 knots tak, yaani 900 million steps.

### Optimal

Node 6 renamings me se har ek ke liye zyada se zyada 8 states ka map rakhta hai. Parent pehle left map phir right map hai, ek renaming me ek baar. Poore node par recolouring `p` renaming `v` ki entry ko `p` ke baad `v` wali purani entry bana deti hai, yaani chhe entries bas ghoomti hain. Wahi `p` node ke waiting tag me pehle wale ke baad judta hai, aur zarurat par neeche jaata hai. Sawaal range ke tukdon par left se right chalta hai aur state aage deta hai.

## Code likho

Input padho, `runHead` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:border-loom-head-dye-vat-swaps-run]]

Time complexity O((n + q log n) · 6 s) hai aur extra space O(6 n s) hai.

Aam galti: renamings ko galat kram me jodna: teen colours ke swaps commute nahi karte.

**Agar update ke gine chune roop hain, to sabke neeche jawab pehle se rakho.**

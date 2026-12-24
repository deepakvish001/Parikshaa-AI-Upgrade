## Samasya

**Dono rules me fit hone wala sabse chhota code banao, dictionary order me pehla.**

```text
Input   Output
m*go?   6
?an*    mangoa
```

`mangoa` me pehla rule `m`, `an` par star, phir `go` aur ek letter padhta hai. Doosra ek letter, `an` aur star. Chhe letters sabse kam hain.

## Samasya samjho

- Dono rules ko poora code use karna hai.
- Pehle lambaai, phir dictionary order.
- Star kuch bhi na le sakta hai.

> **Note:** Ek-ek rule ko alag jaanchne se code nahi milta; dono saath chalne chahiye.

## Hal tak pahuncho

### Example 1: do stars jinhe baantna padta hai

`*c` aur `b*` lo. Code `b` se shuru aur `c` par khatam hona chahiye. Ek letter dono nahi ho sakta, to shortest `bc` hai, lambaai 2. Khaali aur ek letter wale code fail hain.

**Kyun ye example?** Isse dikhta hai ki letter tabhi saanjha hota hai jab dono rules maanein.

### Brute force

Lambaai 0 se har shabd kram me banao aur dono rules jaancho. 26 letters ke saath thodi jagahon ke baad ye namumkin hai.

### Optimal

`f(i, j)` wo kam se kam letters hain jo `p` ke `i` aur `q` ke `j` nishaan hone ke baad chahiye. Star muft me chhoda ja sakta hai, ya doosre rule ka likha letter le sakta hai. Do saadhe nishaan milne chahiye. `f` ant se bharo. Phir aage chalo: shortest raaste ke har jode ko rakho, aur har jagah unme sabse chhota letter chuno.

## Code likho

Input padho, `commonWord` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-stall-rules-common-word-run]]

Time complexity O(n · m) hai aur extra space O(n · m) hai.

Aam galti: sirf ek best joda pakadna, jisse baad me chhota letter chhoot sakta hai.

**Pehle peeche se doori nikalo, phir saari barabar states par aage letters chuno.**

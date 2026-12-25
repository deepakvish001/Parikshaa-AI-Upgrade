## Samasya

**Purani cheezon ke owners ko class, phir din, phir ulte names se kaise list karein?**

```text
Input       Output
4 3         asha meena ravi
ravi 7 5
asha 6 4
meena 7 9
kabir 8 1
```

Limit 3 hai, to 1 din wala Kabir hat jaata hai. Asha class 6 mein hai, to wo pehli hai. Meena aur Ravi dono class 7 mein hain, aur Meena ki cheez zyada din se padi hai.

## Samasya samjho

- Class text mein aati hai, aur text order `"10"` ko `"9"` se pehle rakhta hai.
- Sirf aakhri rule ulta chalta hai, to poore sort par `reverse=True` galat hai.

> **Note:** name ko number ki tarah negate nahi kar sakte.

## Hal tak pahuncho

### Example 1: do records jo class aur din par barabar hain

`(anu, "9", 4)`, `(dev, "10", 4)` aur `(veer, "9", 4)` lo, limit 0. Names par ulta sort veer, dev, anu deta hai. Phir `(int(cls), -days)` par sort karte hain: veer aur anu ki key `(9, -4)` hai, dev ki `(10, -4)`. Sort stable hai, isliye veer, anu se pehle hi rehta hai. Jawab hai veer, anu, dev.

**Kyun ye example?** isme doosre stable pass aur classes ka number order dono dikhte hain.

### Brute force

Har record ko teen rules haath se compare karke list mein sahi jagah daalo. Yeh `O(n * n)` hai, 3000 records par lakhon comparisons.

### Optimal

Pehle `filter` `days >= limit` wale records rakhta hai. Phir name par `reverse=True` wala `sorted` sabse kamzor rule tay karta hai. Doosra `sorted`, `key=lambda r: (int(r[1]), -r[2])` ke saath, do mazboot rules tay karta hai. Stable sort barabar keys ko purane order mein rakhta hai, to ulte names bache rehte hain. Cost `O(n log n)` hai.

## Code likho

Input padho, `notice` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: class ko text hi rehne dena, jo class 1 se 9 tak chalta hai aur class 10 aate hi toot jaata hai.

**Sabse kamzor rule par pehle sort karo aur sabse mazboot par aakhir mein.**

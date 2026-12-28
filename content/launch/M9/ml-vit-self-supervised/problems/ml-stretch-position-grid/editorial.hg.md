## Samasya

**Position table ke grid wale hisse ko tiles ki nayi rows aur columns tak badlo aur class row ko waise hi rakho.**

```text
Input       Output
2           99.000000
1 2 1 3 1   10.000000
99          15.000000
10          20.000000
20          -5.000000
2 2 1 3 1   6.000000
-5          12.000000
0           18.000000
6
12
30
```

Do purani tiles par teen nayi: bahar ki do purane beech se aage padhti hain aur 10 aur 20 par rok di jaati hain, beech wali aadhe par padhti hai, 15.

## Samasya samjho

- Row 0 class token ki hai aur milane mein hissa nahi leti.
- Tile ka beech uske kinaare se aadhi tile door hota hai; formula ke dono aadhe wahin se aate hain.
- Rows aur columns alag alag factor se badal sakte hain.

> **Note:** Isi wajah se chhoti photos par train hua model badi photos par shuru ho sakta hai. Aam salah hai ki baad mein thodi extra training karo.

## Hal tak pahuncho

### Example 1: teen jagah se do

Ek row mein purani positions 6, 0, 12, nayi chaudai 2. Naya column 0 jagah 0.5 · 1.5 − 0.5 = 0.25 par padhta hai, isliye 0.75 · 6 + 0.25 · 0 = 4.5 milta hai. Naya column 1 jagah 1.5 · 1.5 − 0.5 = 1.75 par padhta hai aur 0.25 · 0 + 0.75 · 12 = 9 paata hai.

**Kyun ye example?** Dono aadhe na hon to jagah 0 aur 1.5 hoti, jo baayein jhuki hui hai.

### Brute force

Saari nayi tiles par loop chalao aur har ek ke liye `D` numbers ki chaar rows milao. Sahi hai, par har number ek Python step leta hai.

### Optimal

Rows ki jagah sirf `i` par tiki hai, columns ki sirf `j` par. Dono lists ek saath nikalo, seema mein laao, neeche round karo aur fractions rakho. Pehle row fractions se purani rows milao, isse `nh` by `gw` ka grid banta hai; phir uske columns milao. Dono steps ko guna karke kholo to statement ke theek chaar terms milte hain. Aakhri row par agla index bahar hota, isliye use seema mein rakho; uska hissa 0 hai.

## Code likho

Input padho, `stretch_positions` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((gw + nw) nh D) hai aur extra space O(nh nw D) hai.

Aam galti: Poori table ko ek lambi list ki tarah kheenchna, class row ke saath. Tab ek tile row ka ant agli row ki shuruaat se mil jaata hai.

**Jagahon ka size badlo, list ka nahi.**

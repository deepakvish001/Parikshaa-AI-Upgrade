## Samasya

**Naam ke saare splits mein se sabse bade score sum wala dhoondo, ties ke tay rules ke saath.**

```text
Input                                 Output
1                                     -6000 2 1 2
6 -9000
ram ramp ur p pur u
-3000 -2500 -3500 -4000 -4500 -4200
rampur
```

`ramp` aur `ur` ka sum -6000 hai, jo bina unknown letter wale baaki do splits ke sum -7500 aur -10500 se bada hai.

## Samasya samjho

- Scores negative hain, isliye har extra piece ka kuch kharch hai. Lamba piece tabhi achha hai jab wo kaafi aam ho.
- Unknown letter ek asli choice hai, sirf majboori ka raasta nahi.
- Sum barabar ho to ginti faisla karti hai, aur phir pehla lamba piece.

> **Note:** Unigram tokenizer, jaise SentencePiece mein, text aise hi kaatta hai. Yahan whole number scores se ties exact hain; decimals ke sum mein aisa nahi hota.

## Hal tak pahuncho

### Example 1: ek chhota naam

Naam `abc` lo, `a` -10, `ab` -20, `bc` -20, `c` -10, aur `miss` -50. Jagah 2 se best `c` hai: -10, 1 piece. Jagah 1 se `bc`: -20, 1 piece. Jagah 0 se `ab` + `c` ka -30, 2 pieces, aur `a` + `bc` ka bhi wahi. Lamba pehla piece jeetta hai: `ab`, `c`.

**Kyun ye example?** Score aur ginti dono barabar hain, isliye isse aakhri tie rule dikhta hai.

### Brute force

Letters ke beech har gap ya to kat-ta hai ya nahi, isliye 60,000 letters ke naam ke itne splits hain ki sab try karna mumkin nahi.

### Optimal

Bache hue naam ko farq nahi padta ki hum wahan kaise pahunche. Ant se shuru ki taraf chalo aur har jagah ke liye bache hisse ka best score aur pieces ki ginti rakho. Ek jagah se zyada se zyada 12 pieces shuru ho sakte hain. Lambe pehle try karo aur sirf sach mein behtar pair par badlo, phir rakhe hue sizes ko baayein se follow karo.

## Code likho

Input padho, `best_cut` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(12 · n) hai aur extra space O(n) hai.

Aam galti: Baayein se chalkar har jagah tak pahunchne ka best tareeka rakhna. Score sahi aata hai, par tab tie rule lambe aakhri piece ko chunta hai, lambe pehle piece ko nahi.

**Har jagah ka faisla ek baar karo, jab bache hisse ka best pehle se pata ho.**

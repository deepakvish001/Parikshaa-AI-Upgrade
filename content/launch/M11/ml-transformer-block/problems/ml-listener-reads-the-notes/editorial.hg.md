## Samasya

**Decoder ka ek block banao: likhe shabd dekho, encoder ke notes dekho, phir feed-forward hissa, har ek saaf ki hui copy par.**

```text
Input         Output
1             6.143960 0.708025
1 2 3 2 1 2   -0.180363 7.032349
3
3 1
0 4
1 0
0 1
2 2
1 0
0 1
1 0
0 1
1 0
0 1
1 0
0 1
1 0
0 1
1 0
0 1
1 0
0 1
1 0
0 1
1 0
0 1
1 0
0 1
```

Shabd 0 khud ko dekh kar (3, 1) se (4, 0) banta hai, phir notes se (1.143966, 0.708020) aur feed-forward hisse se (1, 0) paata hai.

## Samasya samjho

- `T` aur `S` aam taur par alag hote hain, isliye doosri score table square nahi hoti.
- Har chitthi ke asli notes ki ginti apni hai.
- Har hisse ke baad table badalti hai, isliye agle se pehle use phir saaf kiya jaata hai.

> **Note:** Encoder poori ho chuki chitthi padhta hai, isliye wahan kuch bhi future nahi hai. Isi wajah se translator apna pehla shabd likhte waqt source ka aakhri shabd dekh sakta hai.

## Hal tak pahuncho

### Example 1: ek shabd, do notes

Shabd 0 ko 1 likha shabd dikhta hai, wo khud, weight 1 ke saath. Agar notes ke scores uske liye 0 aur log 3 hain, to weights 0.25 aur 0.75 hain. Teesra note filler ho to use 0 milta hai, uske numbers kitne bhi bade hon.

**Kyun ye example?** Isme ek hi shabd ke liye dono masks saath saath dikhte hain.

### Brute force

Chitthi dar chitthi aur shabd dar shabd chalo, lists ko dikhne wali rows tak kaato, aur seedhe formulas lagao. Mask ki zaroorat nahi, par Python mein loops dheeme hain.

### Optimal

Ek `attend` likho jo allowed jodon ki table leta ho. Likhe shabdon ke liye wo lower triangle hai; notes ke liye wo column number ko `lens` se milati hai, shape `(B, 1, 1, S)` mein. Mana kiye scores minus infinity bante hain, har row ka sabse bada score ghatta hai, aur softmax mana ki gayi rows ko theek 0 deta hai. Heads mein baantne ke liye reshape aur phir axes ki adla badli karo, aur jodte waqt ulte kram mein.

## Code likho

Input padho, `writer_block` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(B T (T + S) d + B (T + S) d^2 + B T d m) hai aur extra space O(B heads T (T + S)) hai.

Aam galti: Notes par bhi triangle laga dena. `T = S` ho to shapes bhi baith jaate hain aur kuch crash nahi hota.

**Tumhare apne shabdon ka future hota hai, notes ka nahi.**

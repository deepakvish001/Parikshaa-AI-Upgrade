## Samasya

**Aisi layers chalao jinke channels groups mein bante hain, har ek ke baad shuffle karo, aur batao kaunse inputs kaunse outputs tak pahunch sakte hain.**

```text
Input         Output
1             3.000000
1 2 1 1 1 0   15.000000
3 5           6.000000
4 2 1 1       21.000000
1 2 3 4       1 0
0 0 0 1       0 1
              1 0
              0 1
```

Har counter ek input channel dekhta hai aur do outputs banata hai; shuffle 3, 6, 15, 21 ko 3, 15, 6, 21 bana deta hai.

## Samasya samjho

- Groups ki ginti har layer mein badal sakti hai.
- Aakhri layer ke baad bhi shuffle hota hai.
- `reach` connections ke baare mein hai, weights ki values ke baare mein nahi.

> **Note:** `g` groups se layer mein `g` guna kam weights aur guna hote hain. Shuffle mein sirf kram badalta hai, aur wo baantne se hua nuksaan theek kar deta hai.

## Hal tak pahuncho

### Example 1: do groups mein chhe channels

Groups ke outputs ko `a0 a1 a2` aur `b0 b1 b2` naam do. Table mein har row ek group ho aur use column dar column padho to `a0 b0 a1 b1 a2 b2` banta hai. Agli layer mein do groups hon to pehle ko `a0 b0 a1` milta hai aur doosre ko `b1 a2 b2`. Dono mein `a` aur `b` ke channels hain, isliye do layers ke baad har input har output tak pahunchta hai.

**Kyun ye example?** Do groups mein teen channels se dikhta hai ki table aur uska transpose ek jaise nahi hain.

### Brute force

Har output number ko nested loops se nikaalo. Sabse bade test mein lagbhag 60 million guna hain, jo plain Python loops ke liye bahut zyada hain.

### Optimal

Har group ek chhoti aam layer hai: uske channels ki slice lo, aur saari windows par ek tensor product se uske outputs milte hain. Groups ko jodo aur bias add karo. Shuffle ke liye channel numbers ko `(g, M/g)` shape ki table mein likho, transpose karo aur flatten karo: yahi naya kram hai. Raaston ke liye identity table se shuru karo. Har layer mein group ke saare outputs ko group ki rows ka union milta hai, aur phir rows bhi usi naye kram mein lagti hain.

## Code likho

Input padho, `counters_and_shuffle` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(L N M oh ow (C/g) kh kw) hai, har layer mein g matrix products ke saath, aur extra space O(N C H W kh kw / g) hai.

Aam galti: `(M/g, g)` mein reshape karna. Wo ulta shuffle hai, aur dono numbers barabar hon to galti chhup jaati hai.

**Kaam bachane ke liye baanto, groups ki baat karane ke liye shuffle karo.**

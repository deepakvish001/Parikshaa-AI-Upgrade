## Samasya

**Layers ki chain ka Jacobian nikaalo aur har sire se multiply karne ki cost batao.**

```text
Input     Output
2         6 6
2         0.000000 2.000000
3 2       0 0
1 2 0.5   -3.000000
1 0       1.000000
0 1
2 2
1 3
2
1 1 -1
1
2 1
-1 2
3
0.5
```

Pehli layer ki rows 1, 2 aur 0.5 se scale hoti hain aur doosri layer ki row 2 se; 1 by 3 aur 3 by 2 table ka ek product 6 leta hai.

## Samasya samjho

- Slope output ka hota hai, isliye wo weight table ki poori row ko scale karta hai.
- Product mein pehli layer sabse daayein hoti hai.
- Ek hi layer ho to koi product nahi, aur dono bill 0 hain.

> **Note:** Dono tarah se table ek hi aata hai. Sirf bill alag hai.

## Hal tak pahuncho

### Example 1: chaar inputs, paanch ki hidden layer, phir paanch ki ek aur, aur ek output

Sizes 4, 5, 5, 1 hain. Output se: 1 · 5 · 5 + 1 · 5 · 4 = 45. Input se: 5 · 5 · 4 + 1 · 5 · 4 = 120.

**Kyun ye example?** Har training loss mein ek hi output hota hai, aur isse dikhta hai ki training ulti kyun chalti hai.

### Brute force

Har pehle input ko 1 se hilao aur us hilne ko network se guzaaro. Ye sahi hai, par ye input side ka raasta hai, chahe network ek hi number par khatam ho.

### Optimal

Har weight table ki rows ko slopes se scale karke layers ke Jacobians banao. Output ki taraf se chalta hua table aakhri layer jitni rows rakhta hai, isliye har pehle wali layer ki cost wo ginti guna uska size hai. Input ki taraf se wo pehle input jitne columns rakhta hai, isliye har baad wali layer ki cost uska size guna wo ginti hai. Dono jodo, phir saste kram mein multiply karo.

## Code likho

Input padho, `chain_and_bills` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(the smaller of the two bills) hai aur extra space O(the largest table on the way) hai.

Aam galti: Columns ko slopes se scale karna. Slope inputs ke sum ke baad lagta hai, isliye wo output ka hai.

**Chain ke patle sire se shuru karo; jo table saath chalta hai wo patla rehta hai.**

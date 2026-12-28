## Samasya

**Batch ke har shabd ko usi chauda karo, modo, patla karo layer se guzaaro aur beech ki wo jagah gino jise koi shabd nahi jagata.**

```text
Input     Output
1         2.500000 5.000000
1 2 2 3   3.500000 1.000000
1 2       1
2 -1
1 0 -1
0 1 -1
1 0 0
1 0
0 2
5 5
0.5 1
```

Beech ki lists 2, 2, 0 aur 3, 0, 0 hain. Patla karke bias jodne par 2.5, 5 aur 3.5, 1 milte hain. Sirf teesri jagah dono mein 0 hai.

## Samasya samjho

- `x` mein shabd rows hain, isliye matrix right mein aata hai: `(B, T, d)` milta hai `(d, h)` se.
- Bias modne se pehle judta hai, aur doosra result moda nahi jaata.
- Jagah tabhi soyi hui hai jab kisi bhi text ka koi shabd use na jagaye.

> **Note:** Yahan shabd ek doosre ko nahi dekhte. Shabdon ko aapas mein milana attention ka kaam hai; ye layer har shabd par akele sochti hai.

## Hal tak pahuncho

### Example 1: ek shabd, ek number

x = 2 lo, beech mein do jagah, weights 1 aur -1, bias 0 aur 1. Chauda karke: 2 aur -1. Mod kar: 2 aur 0. Patla karne ke weights 3 aur 5 hain aur bias -7, to output 2 · 3 + 0 · 5 - 7 = -1.

**Kyun ye example?** Output negative hai, isse dikhta hai ki sirf beech ka hissa mudta hai.

### Brute force

Texts, shabdon, beech ki jagahon aur input numbers par chaar loops. Sahi hai, par Python laakhon products ek ek karke karta hai.

### Optimal

Matrix product aakhri do axes par chalta hai, isliye poora batch ek saath guzarta hai: ek product, ek bias, ek element-wise maximum, phir ek product aur bias. Ginti ke liye dekho ki beech ka array text aur shabd dono axes par 0 hai ya nahi, aur haan wali jagahon ko jodo.

## Code likho

Input padho, `desk_work` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(B T d h) hai aur extra space O(B T h) hai.

Aam galti: Har text mein alag zeros dekh kar gintiyan jodna. Tab ek jagah kai baar gin li jaati hai, ya tab bhi jab doosra text use jagata hai.

**Har shabd ke liye wahi weights: chauda karo, modo, patla karo.**

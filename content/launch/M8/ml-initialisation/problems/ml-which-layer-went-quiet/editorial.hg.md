## Samasya

**Har layer ke gradient norm se nikalo ki gradient wapas aate waqt kitni tezi se badhta hai, aur har run ki kharabi ka naam do.**

```text
Input                                               Output
1                                                   -1.00000000 vanishing 0
4 5                                                 0.00000000 dead 3
1.000e-04 1.000e-03 1.000e-02 1.000e-01 1.000e+00   1.00000000 exploding 0
2.000e+00 2.000e+00 0 2.000e+00 2.000e+00           0.00000000 healthy 0
1.000e+04 1.000e+03 1.000e+02 1.000e+01 1.000e+00
3.000e-01 3.000e-01 3.000e-01 3.000e-01 3.000e-01
```

Run 1 ke logarithms -4, -3, -2, -1, 0 hain. Slope 1 hai, growth -1, aur 4 steps par -4 banta hai, isliye vanishing hai.

## Samasya samjho

- Growth output se input ki taraf naapi jaati hai, isliye wo minus slope hai.
- Zeros line mein nahi aate, par baaki layers apne number rakhti hain.
- Zero tabhi dead layer hai jab chhote number wali koi layer alive ho.

> **Note:** Input ke paas ke zeros kisi tooti layer ka nishaan nahi hain. Gradient raste mein itna chhota ho gaya ki pehli layers ke liye kuch nahi bacha.

## Hal tak pahuncho

### Example 1: chaar layers ka run, beech mein ek khaali jagah

Norms 100, 0, 1, 1 hain. Points (1, 2), (3, 0), (4, 0) hain. Means 8/3 aur 2/3 hain. Slope lagbhag -0.71 hai, isliye growth lagbhag 0.71. Layer 2 ka norm 0 hai aur layer 1 alive hai: dead, layer 2.

**Kyun ye example?** Isse dikhta hai ki dead run mein bhi growth batani hoti hai.

### Brute force

Har run ke alive points ek list mein jama karo aur sums nikalo. Ye sahi hai, dheema sirf isliye ki Python har number par chalta hai.

### Optimal

Alive aur dead ke liye 1 aur 0 ki table banao aur use har row ke sum mein multiply karo. Saari lines ek saath fit hoti hain. Left se running "or" khaali jagah dhoondhta hai. Phir saare runs ke liye ek saath pehla fit hone wala rule lo.

## Code likho

Input padho, `read_run` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(runs · L) hai aur extra space O(runs · L) hai.

Aam galti: 0 ke logarithm se bachne ke liye ek chhota number jod dena. Tab dead layer poori line ko apni taraf kheench leti hai.

**Logarithm lete hi das ki powers seedhi line ban jaati hain.**

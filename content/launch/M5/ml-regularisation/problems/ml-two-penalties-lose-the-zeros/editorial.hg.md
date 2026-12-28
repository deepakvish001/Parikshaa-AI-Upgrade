## Samasya

**Do penalties wale training loop ko theek karo, taaki bekaar weights theek 0 hon aur ant step size par na tike.**

```text
Input              Output
1                  0.840000000 0.000000000
2 2 2 0.5 0.25 2   1 2.600900000
2 0
0 2
4 0.5
```

Doosra weight har move mein 0.125 par jaata hai aur 0.25 ghatta hai, isliye 0 par rehta hai. Pehla weight 0, 0.6, 0.84 chalta hai.

## Samasya samjho

- Rule 1 sirf error ki slope leta hai, koi penalty nahi.
- Rule 2 har weight ko akela dekhta hai, kyunki uske sum mein mile jule hisse nahi hain.
- Weights ke saath aakhri kaam shrink hona chahiye.

> **Note:** Poori cost ki slope ke ulta chalna, pehli penalty ke liye weight ke sign ke saath, bhi jawab ke paas pahunchta hai. Bas wo 0 par kabhi nahi rukta: ek taraf se doosri taraf koodta rehta hai.

## Hal tak pahuncho

### Example 1: ek weight haath se

v = -1, s = 0.5, a = 0.4, b = 2. 0.5 · 0.4 = 0.2 ghatao: -0.8 bachta hai. 1 + 0.5 · 2 = 2 se divide karo: naya weight -0.4 hai. v = 0.15 hota to kuch nahi bachta, isliye weight 0 hota.

**Kyun ye example?** Isme dono penalties aur ek negative weight hai, aur dikhta hai ki 0 kab aata hai.

### Brute force

Har weight ke liye sabse achha positive point, sabse achha negative point aur 0 aazmao, aur unki keemat milao. Ye sahi hai, par saari rows par seedhe loops mein chalta hai.

### Optimal

Positive taraf rule 2 ki slope `(u - v) / s + a + b·u` hai. Wo `u = (v - s·a) / (1 + s·b)` par 0 hai, aur agar ye positive nahi to 0 jeetta hai. Negative taraf iska mirror hai. Isliye `s·a` ghatta hai, aur move ke baad ghatta hai.

## Code likho

Input padho, `train_two_penalties` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(steps · n · d) hai aur extra space O(n + d) hai.

Aam galti: Sirf ek galti theek karna. Sahi kram par poori penalty ghatane se lagbhag sab 0 par rehta hai; sahi size par galat kram chhote numbers wapas le aata hai.

**Error se move karo, phir penalty ke step wale hisse jitna shrink karo.**

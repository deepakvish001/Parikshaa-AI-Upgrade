## Samasya

**Har nayi recording ki ghanti ki dhun batao, jabki har bajane wale ki raftaar alag hai aur badalti rehti hai.**

```text
Input                                                                                                                                                                              Output
1                                                                                                                                                                                  0 1
7004 0 2 1 2
0 0.04 1.94 1.46 1.26 0.88 0.71 0.62 0.39 0.42 0.33 5.41 3.83 2.93 2.14 1.66 1.21 0.97 3.49 2.60 1.97 1.43 1.04 0.76 0.47 7.73 5.82 4.40 3.31 2.57 2.02 1.50 1.12 0.02
1 0.02 1.96 1.54 1.24 1.00 0.65 0.61 0.49 0.35 0.24 7.01 5.32 3.93 3.05 2.21 1.73 1.28 0.94 5.37 4.13 3.07 2.35 1.77 1.48 1.01 0.83 3.86 2.90 2.07 1.51 1.14 0.84 0.71 0.48 0.06
-0.03 1.92 1.49 1.11 0.83 0.62 0.50 0.34 0.27 5.36 4.05 3.04 2.26 1.67 1.28 0.88 0.74 3.92 2.98 2.28 1.77 1.36 0.99 0.82 0.54 7.56 5.74 4.45 3.39 2.57 1.99 1.56 1.17 0.94 0.05
0.03 1.84 1.59 1.13 0.78 0.60 0.53 0.34 0.23 7.24 5.46 4.16 3.17 2.36 1.86 1.43 1.05 5.19 3.94 2.91 2.17 1.61 1.31 0.98 0.79 3.79 2.77 2.05 1.64 1.23 0.89 0.60 0.56 -0.01
```

Dono nayi rows usi dhun ki choton ke kram mein hain jo unke liye print hui hai. Sirf har chot ke palon ki ginti alag hai.

## Samasya samjho

- Ticket ke do raseed numbers dhunon ke baare mein kuch nahi batate.
- Ek case ki saari dhunon mein wahi chotein hain; sirf kram unhe alag karta hai.
- Phone door ho to poori recording halki hoti hai, dhun alag nahi hoti.

> **Note:** Recordings ki ek jodi ko kareeb 60 by 60 cells ki table chahiye. 100 recordings aur 32 naam wali hon to ye ek crore se zyada cells hain, yaani ek hi case par plain Python ka ek second se zyada.

## Hal tak pahuncho

### Example 1: do chhoti rows

a = 1, 5, 2 aur b = 1, 1, 5, 2 lo. Pal pal milao to 5 ke saamne 1 aata hai aur farq bada hai. Agar a ka pehla 1, b ke dono 1 se mil sake, to 5 ke saamne 5 aur 2 ke saamne 2: cost 0.

**Kyun ye example?** Isse dikhta hai ki loudness barabar ho to dheeme bajane wale ka intezaar muft hai.

### Brute force

Ek baar mein ek jodi lo aur uski table do Python loops se bharo. Lagbhag har recording ka naam wahi milta hai, par sabse badi files mein lagbhag poori time limit lag jaati hai.

### Optimal

Har recording se uska mean ghatao aur spread se divide karo, taaki phone ki doori ka asar na rahe. Phir cell (i, j) ki best cost uska squared farq plus pehle ke teen cells mein se sabse chhoti cost hai. Saare jodon mein cells ka kram ek hi hai, isliye ek NumPy step cell (i, j) ko har jodi ke liye bhar deta hai. Chhoti recordings apna jawab apne aakhri cell par padhti hain. Sabse sasta naam wala saathi hi naam deta hai.

## Code likho

Input padho, `name_tunes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(L^2) array steps, each over q * k * per pairs hai aur extra space O(L * q * k * per) hai.

Aam galti: Saari recordings ko barabar kheench kar ek lambai par lana. Isse dheema bajane wala theek ho jaata hai, par beech mein dheema hone wala nahi.

**Jab samay mudta hai, to ghadi ke saath nahi, sabse achhe raaste ke saath tulna karo.**

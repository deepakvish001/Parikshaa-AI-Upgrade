## Samasya

**Training step theek karo taaki wo output ko saaf photo se milaye, aur hidden aur visible pixels ka alag sachcha mean le.**

```text
Input          Output
1              0.875000 1.000000 0.500000
1 3 1 0 0.75   0.750000 -4.500000 0.000000
2 4 1
0 1 0
1
1
1
0
1 1 0
0 0 1
```

Hidden pixel 4 hona chahiye tha aur output 3 hai, isliye hidden loss 1 hai, chahe wahan kaala scratch tha.

## Samasya samjho

- Network scratch wali photo dekhta hai; saaf photo sirf loss dekhta hai.
- Pixels ka har group poore batch mein apni ginti se divide hota hai.
- Jis group mein koi pixel nahi, uska mean 0 hai.

> **Note:** Visible pixels par scratch wali aur saaf photo barabar hain, isliye galat target sirf scratch par nuksaan karta hai.

## Hal tak pahuncho

### Example 1: chaar pixels ki photo

Saaf photo 1, 2, 3, 4 hai aur pixel 4 scratch se 0 ho gaya. Output 1, 2, 2, 1 hai. Hidden loss (1 - 4) ka square, yaani 9 hai. Visible loss (0 + 0 + 1) / 3, kareeb 0.333 hai. Galat program hidden hisse ke liye (1 - 0) ka square baata 4, yaani 0.25 deta hai.

**Kyun ye example?** Scratch par output kharab hai, phir bhi galat number chhota dikhta hai.

### Brute force

Pixel dar pixel chalo, farq ke square do lists mein rakho, aur har pixel ka hissa gradient mein jodo. Jawab sahi hai par `n * d * k` dheeme steps lagte hain.

### Optimal

Do cheezein badalti hain. Farq `y - X` hai, `y - s` nahi. Har pixel ko `w` baata hidden ginti ya `1 - w` baata visible ginti ka hissa milta hai. `V` ka gradient do guna andar ke numbers ka transpose, guna hisse lage farq hai, isliye wo bhi inhi do badlaav se theek hota hai.

## Code likho

Input padho, `restore_step` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * d * k) hai aur extra space O(n * (d + k)) hai.

Aam galti: Loss theek karke gradient chhod dena. Report sahi dikhti hai aur training phir bhi scratch paint karna seekhti hai.

**Kharabi dikhao, par number sach se milakar do.**

## Samasya

**Dibbon ke wo blocks gino jinme XOR kam se kam k wali kam se kam ek jodi ho.**

```text
Input       Output
5 6         3
1 2 7 3 2
```

Shuru ki jodiyon me sirf dibbe 1 aur 3 XOR 6 ya zyada dete hain, to box 3, 4 ya 5 par khatam hamper tabhi gina jaata hai jab wo dibbe 1 se shuru ho.

## Samasya samjho

- Jodi hamper ke andar ke koi bhi do dibbe ho sakte hain, padosi hona zaroori nahi.
- XOR theek k ho to bhi takraav hai.
- Ginti karib paanch billion ho sakti hai.

> **Note:** Ek jodi kaafi hai, isliye bas sabse aage shuru hone wali jodi maayne rakhti hai.

## Hal tak pahuncho

### Example 1: shuru me takraav, phir shaant dibbe

k = 4 aur codes 5, 1, 0, 2 lo. Dibbe 1 ke pehle kuch nahi. Dibba 2, dibbe 1 se takraata hai, kyunki 5 XOR 1 = 4, to best = 1. Dibba 3, dibbe 1 se takraata hai, XOR 5. Dibba 4, dibbe 1 se, XOR 7. Total 0 + 1 + 1 + 1 = 3.

**Kyun ye example?** Jodi bahut pehle mili, phir bhi baad ka har dibba ek hamper jodta hai.

### Brute force

Har end se left chalo jab tak takraav na mile. Takraav kam hon to ye karib 5 billion checks hain.

### Optimal

End r fix karo. Start l chalta hai agar kisi takraane wali jodi ke dono dibbe l aur r ke beech hon. l chalta hai to har chhota l bhi chalta hai, to sahi starts 1 se `best` tak hain, jahan `best` r tak khatam hone wali kisi bhi takraane wali jodi ka sabse aage ka pehla dibba hai. Har r ke liye `a_r` ka sabse haal ka purana partner aise binary tree me dhoondho jiske nodes latest position yaad rakhte hain. k ke saath chalo: jahan k ka bit 0 hai, doosri branch pehle hi k se badi hai, to uski position lo, phir barabar wali branch me jao. Jahan k ka bit 1 hai, ulti branch hi leni padegi.

## Code likho

Input padho, `livelyHampers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:sweet-box-hampers-with-clash-run]]

Time complexity O(21 · n) hai aur extra space O(21 · n) hai.

Aam galti: theek k par khatam hone wali branch ko bhool jaana.

**Jab ek achhi jodi kaafi ho, to sirf sabse haal wali rakho aur jodte jao.**

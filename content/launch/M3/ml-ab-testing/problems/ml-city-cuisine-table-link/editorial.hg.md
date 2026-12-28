## Samasya

**Naapo ki ginti ka table "row aur column mein link nahi" se kitna door hai, aur sabse door wala cell batao.**

```text
Input      Output
2          20.000000000 2 0 0 3.872983346
2 3        6.666666667 2 0 0 -2.357022604
30 10 20
10 30 20
3 3
4 4 12
0 0 0
16 6 8
```

Har expected count 20 hai aur chaar cells 10 door hain, isliye `S` 4 guna 100 / 20 = 20 hai. Unke `d` plus ya minus 3.87 hain; tie mein row 0, column 0 jeetta hai.

## Samasya samjho

- Saare expected counts sirf totals se mil jaate hain.
- `df` batata hai ki totals tay hone ke baad kitne cells apni marzi se bhar sakte ho.
- `d` ka sign batata hai "ummeed se zyada" ya "kam".

> **Note:** Bahut bada `S` ek hi cell se bhi aa sakta hai, isliye poore table ki kahani sunane se pehle cells dekho.

## Hal tak pahuncho

### Example 1: do hostels ke snacks

Table 8, 2 aur 4, 6 hai. Row totals 10 aur 10, column totals 12 aur 8, isliye 6, 4, 6, 4 ki ummeed hai. Har farq ka size 2 hai aur S = 4/6 + 4/4 + 4/6 + 4/4 = 3.3333. Pehla d 2 / root(6 x 0.5 x 0.4) = 1.826 hai.

**Kyun ye example?** Yahan `d` ke chaaron sizes barabar hain, isse dikhta hai ki chhote tables mein tie rule kyun zaroori hai.

### Brute force

Har cell ke liye row aur column phir se jodo. 250 guna 400 ke table mein 65 million jod lagte hain, seedhe Python mein bahut dheema.

### Optimal

Totals ek baar lo aur khaali lines hata do, warna sirf 0 se divide hoga. Do total arrays ka outer product bata N hi expected counts ka poora table hai. `S` aur saare `d` poore table ke steps se aate hain. Maximum se 1e-9 ke andar wali pehli jagah lo aur bachi hui rows aur columns ki list se purani jagah nikalo.

## Code likho

Input padho, `link_in_table` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r c) hai aur extra space O(r c) hai.

Aam galti: Seedhe farq compare karna, ya farq bata root expected. Badi rows aur columns ke cells kam hil sakte hain, aur ye sirf do hisse hi theek karte hain.

**Ek number batata hai ki link hai ya nahi; naape hue farq batate hain ki kahan.**

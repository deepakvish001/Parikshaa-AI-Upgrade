Nested loop bas ek aisa loop hai jiski body me doosra loop hai. Wo niyam jo sab samjhata hai:

**Bahar wale loop ke har ek round ke liye, andar wala loop poora chalta hai, shuru se ant tak.**

Udaharan 1 n rows aur m columns ka multiplication grid chhaapta hai. Bahar wala loop row `i` chunta hai. Us row ke liye andar wala loop har column `j` se guzarta hai aur `i * j` chhaapta hai. Jab andar wala loop khatam hota hai, row poori ho jaati hai, isliye hum newline chhaapte hain. Phir bahar wala loop agli row par jaata hai, aur andar wala loop phir se `j = 1` se shuru hota hai.

Input `3 4` ke liye output hai:

```text
1 2 3 4
2 4 6 8
3 6 9 12
```

`(i, j)` ka kram dekho: (1, 1), (1, 2), (1, 3), (1, 4), phir (2, 1), (2, 2), aur aise hi aage. Andar wala variable tez badalta hai, ghadi ke seconds ki tarah; bahar wala dheere badalta hai, minutes ki tarah.

Teen baatein dhyaan do:

- **Har loop ke liye alag naam rakho.** Yahan `i` row hai aur `j` column. Agar dono loops `i` use karein, to wo ek hi variable par ladte hain, ya ek doosre ko chhupa deta hai.
- **Andar wala loop har bahar ke round me dobara shuru hota hai**, kyunki uski shuruaat, `int j = 1`, har baar phir chalti hai.
- **Line kahan rakhi hai, ye maayne rakhta hai.** Newline andar wale loop ke baad par bahar wale loop ke andar hai, isliye wo har row me ek baar chalti hai. Andar wale loop me hoti to har number ke saath chalti.

`if (j > 1)` sirf do numbers ke beech space chhaapta hai, isliye koi line space par khatam nahi hoti.

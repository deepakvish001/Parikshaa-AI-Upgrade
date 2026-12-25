## Samasya

**Sabse zyada machhliyaan pakdo, aur phir penalty sabse kam rakho.**

```text
Input      Output
5 13 3 5   3 84
1 2
2 0
1 5
2 1
1 9
```

Teen machhliyaan fit hoti hain; ek chhoti aur do badi 24 minute aur slips ke 60 leti hain.

## Samasya samjho

- Har slip 20 jodta hai par time nahi leta.
- Ginti penalty se pehle compare hoti hai.
- Chhoti machhliyaan pehle pakadne se minute kam rehte hain.

> **Note:** Bina slip wali badi machhli kai slips wali chhoti se behtar ho sakti hai.

## Hal tak pahuncho

### Example 1: phisalti hui chhoti machhli

T = 7, a = 2, b = 5 lo, 0 aur 9 slips wali chhoti machhliyaan aur 0 slip wali ek badi. Do machhliyaan fit hoti hain. Dono chhoti: 2 + 4 + 180 = 186. Ek chhoti aur badi: 2 + 7 = 9.

**Kyun ye example?** Isse dikhta hai ki sabse tez set sabse sasta set nahi hota.

### Brute force

Ginti ki har jodi try karke plan chalao. 50000 machhliyon par croron jodiyaan hain.

### Optimal

Ek kind ki saari machhliyaan barabar time leti hain, to sabse kam slips wali lo. Chhoti ko badi se pehle rakhne par minuton ka sum sabse chhota hota hai. Chhoti ki har ginti i try karo; badi utni jitni fit hon. Minuton ka sum `a·i(i+1)/2 + j·i·a + b·j(j+1)/2` hai, aur slips prefix sums se.

## Code likho

Input padho, `derbyPlan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-kinds-of-catch-derby-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: saari chhoti pehle le lena kyunki wo tez hain. Ye ginti ke liye theek hai, penalty ke liye nahi.

**Jab sirf do lengths hon, to ek ki ginti par loop chalao.**

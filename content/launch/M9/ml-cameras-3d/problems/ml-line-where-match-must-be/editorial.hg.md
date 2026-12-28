## Samasya

**Photo 1 ke har click ke liye photo 2 ki wo line nikaalo jis par wahi gaadi honi chahiye, aur wo gaadi jo us par sabse achhi baithe.**

```text
Input           Output
1               0.000000 -1.000000 30.000000 1 1.000000 0.707107
2 3 2           0.000000 -1.000000 55.000000 -1 0.000000 0.000000
100 100 50 40
1 0 0
0 1 0
0 0 1
0 0 0
100 100 50 40
1 0 0
0 1 0
0 0 1
-1 0 0
70 30
20 55
65 60
60 31
10 10
```

Cameras mein bas daayein ek kadam ka farq hai, isliye har line sapaat hai: v = 30 wala click sirf v = 30 ke paas ki gaadi se mil sakta hai.

## Samasya samjho

- `R` aur `t` duniya ko camera mein le jaate hain; camera ki jagah `t` nahi balki $-R^\top t$ hai.
- $a^2 + b^2 = 1$ se $a u + b v + c$ pixels mein doori ban jaata hai, aur $c$ pixel (0, 0) ki doori.
- Sampson distance har line ke sirf pehle do numbers leti hai.

> **Note:** Line ye nahi batati ki gaadi kaunsi hai. Ek line par do gaadiyan ho to dono baithti hain; teesra camera unhe alag karega.

## Hal tak pahuncho

### Example 1: ek camera doosre se aage

Barabar lens lo jinka beech ka pixel (0, 0) hai, aur camera 2 ek kadam aage. Har line (0, 0) se guzarti hai. (3, 4) par click ki line -4u + 3v = 0 hai, aur (6, 9) wali gaadi |-24 + 27| / 5 = 0.6 door hai.

**Kyun ye example?** Isme saari lines ek pixel par milti dikhti hain: wahi jagah jahan photo 2 camera 1 ko dikhati.

### Brute force

Ray ki do jagah photo 2 mein bhejo, jodo, aur har jodi ko loop mein naapo. Ye 4 million jodiyan hain aur har ek mein kai steps, saade Python mein bahut dheema.

### Optimal

Duniya ko hatao: $R = R_2 R_1^\top$ aur $T = t_2 - R t_1$. Ray, uski saathi ray aur $T$ ek plane mein hain, isi se $F$ milta hai. $F p$, $F^\top q$ aur $q^\top F p$ saari rows ke liye ek saath bante hain, aur squares ke do sums column aur row ki tarah judte hain.

## Code likho

Input padho, `match_cars` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · m) hai aur extra space O(n · m) hai.

Aam galti: Shift ke liye $t_2 - t_1$ lena. Dono shifts do alag cameras ke axes mein likhe hain.

**Do photos tab sehmat hain jab dono rays aur cameras ke beech ka kadam ek hi plane mein hon.**

## Samasya

**String ko 2 ya 3 same letters ke dabbon me kaatne ke tareeke gino.**

```text
Input    Output
KKKKDD   1
```

`KKKKDD` me chaar K sirf 2 + 2 me bat-te hain, aur D ki jodi ek dabba hai, to 1 tareeka hai.

## Samasya samjho

- Har letter kram me ek aam hai.
- Ek dabbe me ek hi kism ke 2 ya 3 padosi aam hote hain.
- Alag cut positions alag tareeke ginte hain.

> **Note:** Agar kisi kism ka akela aam doosri kismon ke beech hai, to koi bharai nahi banti aur jawab 0 hai.

## Hal tak pahuncho

### Example 1: ek hi kism ke saat aam

`KKKKKKK` lo. 0 se 7 aamon ki ginti 1, 0, 1, 1, 1, 2, 2, 3 hai. 7 ke liye ways[5] + ways[4] = 2 + 1 = 3, yaani 2+2+3, 2+3+2 aur 3+2+2.

**Kyun ye example?** Ek hi kism ho to har cut allowed hai, isliye formula ka pattern aasani se dikhta hai.

### Brute force

Left se dono dabba sizes try karo aur safal ant gino. Tareeke lambai ke saath exponential badhte hain.

### Optimal

`ways[i]` pehle `i` aamon ki ginti hai, aur khali line ke liye `ways[0] = 1`. Aakhri dabbe me 2 ya 3 letters hain. Aakhri do letters same hon to pehle `i - 2` aamon ki har bharai poori ho sakti hai. Aakhri teen same hon to pehle `i - 3` ki har bharai bhi chalti hai. Dono jodo, modulo lo, aage badho. String par ek pass kaafi hai.

## Code likho

Input padho, `countPackings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mango-row-same-kind-boxes-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: 3 ke dabbe ke liye teen me se sirf do letters check karna, ya do choices me se sirf ek rakhna.

**String ke cuts ginne ho to poochho ki aakhri tukda kaun sa ho sakta hai, aur usse pehle ki ginti jodo.**

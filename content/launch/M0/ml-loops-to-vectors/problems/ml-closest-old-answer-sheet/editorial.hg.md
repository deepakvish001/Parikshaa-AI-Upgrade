## Samasya

**Har nayi sheet ke liye sabse paas wali purani sheet aur uski distance nikalo, memory khatam kiye bina.**

```text
Input   Output
1       0 3.000000
2 3 2   2 2.000000
3 0
6 6
0 0
3 4
6 8
```

Nayi sheet (6, 6) ke gaps purani sheet (6, 8) se 0 aur 2 hain: 0 + 4 = 4, sabse chhota sum, aur root 2 hai.

## Samasya samjho

- Squares ka sabse chhota sum hi sabse chhoti distance bhi hai.
- Sirf `n · m` numbers rakhe jaate hain, `n · m · d` kabhi nahi.
- `argmin` pehli sabse chhoti jagah deta hai, aur yahi tie ka rule hai.

> **Note:** Yahan marks whole numbers hain, isliye barabar distances bilkul barabar hain. Decimals mein tukde thoda round hote hain, aur 0 ki distance chhota negative number ban sakti hai; isliye code 0 par kaatta hai.

## Hal tak pahuncho

### Example 1: ek nayi sheet, ek purani sheet

Nayi (3, 2), purani (5, 4). Seedha: 4 + 4 = 8. Tukdon mein: 9 + 4 = 13, phir 25 + 16 = 41, phir product 15 + 8 = 23. 13 + 41 - 46 = 8.

**Kyun ye example?** Dono tareekon se wahi number aata hai, par tukde gaps ko kabhi store nahi karte.

### Brute force

Sheet by sheet aur question by question milao: 1800 · 2000 · 100 = 360 million steps, Python mein bahut dheema.

### Optimal

Square kholo: nayi ka square plus purani ka square minus product ka do guna. Har ek ko questions par jodo. Pehla column hai, doosra row, teesra matrix product. Broadcasting inhe `(n, m)` table mein jod deta hai.

## Code likho

Input padho, `closest_sheet` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * m * d) hai aur extra space O(n * m) hai.

Aam galti: Naye axes se saare gaps ka array banana. Chhoti class par ye sahi hai aur badi par 2.9 GB maangta hai.

**Square kholo, aur gaps ka bada box kabhi banta hi nahi.**

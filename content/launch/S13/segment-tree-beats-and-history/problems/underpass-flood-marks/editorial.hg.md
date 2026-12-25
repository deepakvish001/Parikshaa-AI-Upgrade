## Samasya

**Paani ranges par chadhta aur utarta hai. Gino ki ek range me kitne naye flood marks paint hue.**

```text
Input      Output
4 7        2
2053       2
1 1 4 3    6
2 1 4
1 2 3 -2
1 1 3 4
2 2 4
1 3 4 1
2 1 4
```

Pehla chadhav marks 2 aur 0 paar karta hai, par 3 tak sirf pahunchta hai. Doosra phir do marks paar karta hai aur 5 tak sirf pahunchta hai. Aakhri do aur paar karta hai.

## Samasya samjho

- Ek event har underpass me zyada se zyada ek mark paint karta hai.
- Paani theek mark par ho to wo naya mark nahi hai.

> **Note:** Utarne se kabhi kuch paint nahi hota, par paani mark se door chala jaata hai.

## Hal tak pahuncho

### Example 1: do groups jo mil jaate hain

`g` = 0, 0, -3 lo aur paani 2 chadhne do. Sirf pehle do 0 paar karte hain, to 2 marks, aur `g` 0, 0, -1 hai. 1 ka chadhav un dono ko phir paint karta hai aur teesra sirf 0 tak pahunchta hai. Ab teeno barabar hain, aur agla chadhav ek saath 3 marks paint karta hai.

**Kyun ye example?** Isse dikhta hai ki kab ek group akela chalta hai aur kab do groups ek ban jaate hain.

### Brute force

Har underpass ko alag se badlo. Ye 450000 · 20000 = 9 billion steps hain.

### Optimal

`g` = paani minus mark rakho. Event ise `min(0, g + v)` banata hai. Har block me sabse bada `g`, uski ginti, doosra sabse bada, aur marks ki ginti rakho. Agar `largest + v ≤ 0` hai, to bas `v` jodo. Agar `second + v < 0` hai, to sirf sabse bada group 0 paar karta hai: wo 0 par aata hai aur uski har jagah ko ek mark milta hai, sab ek tag se. Warna neeche jao. Wahan do alag values dono 0 ban jaati hain, aur isi se extra steps ka kharcha nikalta hai. Child tag ke marks tabhi leta hai jab uske paas block ki sabse badi value ho.

## Code likho

Input padho, `floodMarks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:underpass-flood-marks-run]]

Time complexity O((n + q log n) log n) amortized hai aur extra space O(n) hai.

Aam galti: left half ko badalne ke baad dono halves ko phir se compare karna. Pehle tay karo ki sabse badi value kis half me hai.

**Record ko aisi doori ki tarah dekhna aasaan hai jo kabhi 0 se upar nahi jaati.**

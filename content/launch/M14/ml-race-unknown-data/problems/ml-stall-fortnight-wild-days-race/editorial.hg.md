## Samasya

**Stall ki history se agle 14 din ka andaaza lagao, jismein mean galti bikri ke 6 percent se zyada na ho.**

```text
Input                                                                                                             Output
1                                                                                                                 152.897 146.397 167.147 181.370 99.147 89.147 178.897 137.055 130.555 151.305 165.529 83.305 73.305 163.055
1 1 28
214 211 232 243 163 152 245 200 194 214 223 146 137 226 185 178 198 213 130 122 210 171 161 183 199 116 104 193
```

Chaar shaant hafton ka weekly pattern aur trend seedha agle do hafton mein chalta rehta hai.

## Samasya samjho

- History mein bina nishaan ke aise din hain jab bikri bahut badi thi ya bilkul nahi.
- Aane wale 14 din aam din hain.
- Hafte mein jagah maayne rakhti hai, din ka naam nahi: din `i` aur din `i + 7` ek jaise hain.

> **Note:** 100 mein lagbhag 8 se 13 din ajeeb hain. Aakhri hafte mein ek ya do hi copy kiye hafte ko bigaad dete hain.

## Hal tak pahuncho

### Example 1: ek weekday, paanch hafte

Paanch Mondays ki bikri 50, 52, 300, 56, 58 hai. Mean 103.2 hai. Saari das jodiyon ke hafte ke slope sort karo to beech ki values 2 aur 2 hain, isliye trend 2 har hafte hai. Use hatane par 50, 50, 296, 50, 50 bachta hai, median 50. Agla Monday 50 + 5 · 2 = 60 hai.

**Kyun ye example?** Ek festival mean ko 103.2 tak le jaata hai par dono median ko chhoota bhi nahi.

### Brute force

Slopes ka median aur weekday medians akele hi bar paar kar dete hain, dinon par seedhe double loop se.

### Optimal

Sirf un dinon ko compare karo jinke beech poore hafte hon, taaki har farq se weekly pattern nikal jaaye. Median slope tab tak tikta hai jab tak lagbhag 29 percent se kam din ajeeb hon. Trend hatao, har weekday ka median lo, aur is line se doori dekho. Median doori ke chhe guna se door ke din chhod do, aur shaant dinon par least squares thodi aur saaf line deta hai.

## Code likho

Input padho, `next_fortnight` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^2) hai aur extra space O(n^2) hai.

Aam galti: Pehle fit karna aur phir usi fit se outliers hatana. Ajeeb din tab tak line ko mod chuke hote hain aur spread ko phaila chuke hote hain, isliye unmein se kai aam lagte hain.

**Pehle median se aam din pehchano, uske baad hi mean lagao.**

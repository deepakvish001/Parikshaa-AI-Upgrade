## Samasya

**Fixed width ke teen columns kaise print karein, jahan har ek ki apni side aur filling character ho?**

```text
Input           Output
2               Asha......|0007|****45.50
Asha 7 45.5     Ravi......|0120|**1250.00
Ravi 120 1250   tickets 2
```

`Asha` mein chaar letters hain, isliye uske baad chhe dots. Seat `7` ke aage teen zero. Fare `45.50` banta hai, paanch characters, isliye pehle chaar stars.

## Samasya samjho

- Width sabse kam width hai: lambi value kabhi nahi katti.
- Filling character saaf dikhata hai ki padding kahan gayi.

> **Note:** stream kuch settings yaad rakhta hai aur kuch bhool jaata hai.

## Hal tak pahuncho

### Example 1: name column ke baad seat column

`Sunita` ka ticket lo, seat `31`. Name ke liye `left`, fill `.`, width `10` maangte hain aur `Sunita....` milta hai. Ab seat. Agar sirf width `4` set karein, to stream mein abhi bhi `left` aur `.` hai, aur `31..` print hota hai. Isliye seat se pehle `right` aur fill `0` bolte hain, aur `0031` milta hai.

**Kyun ye example?** pichhle column ki ek bhooli hui setting agle column ko badal deti hai.

### Brute force

Har value ko string banao aur jab tak chaudi na ho loop mein filling characters jodo. Ye sahi hai, par padding teen baar likhni padti hai, aur fare ke do decimals ka tareeka phir bhi chahiye.

### Optimal

Har column se pehle stream ko batao kya chahiye. `setw` sirf agli value ki width deta hai. `setfill` filling character chunta hai, `left` ya `right` side chunta hai, aur `fixed` ke saath `setprecision(2)` point ke baad theek do digits deta hai. `setw` ko chhod kar ye sab badalne tak bane rehte hain.

## Code likho

Input padho, `printTicket` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: `fixed` ke bina `setprecision(2)` lagana, jo do significant digits rakhta hai aur `1250` wale fare ko `1.2e+03` ki shakal mein print karta hai.

**Width har baar set karo, aur yaad rakho ki stream ko abhi kya yaad hai.**

## Samasya

**Har naye coin ke baad wo one-way corridors gino jo strictly mehenge coin ki taraf jaate hain.**

```text
Input     Output
4 5 4     2
5 2 8 4   2
1 2       2
2 3       1
3 4
4 1
1 3
1 9
3 1
2 9
4 10
```

Shuru me halls ki values 5, 2, 8, 4 hain. Hall 1 me 9 aane ke baad 2 se 3 aur 4 se 1 wale corridors rising hain, aur jawab 2 hai.

## Samasya samjho

- Corridor ki ek disha hai.
- Barabar values rising nahi hain.
- Dohraaye gaye corridors alag-alag gine jaate hain, aur changes bane rehte hain.

> **Note:** Change sirf un corridors ko badal sakta hai jo badle hue hall ko chhoote hain.

## Hal tak pahuncho

### Example 1: heavy centre wala star

Centre me 5 ho, aur corridors 3, 6, 9 wale halls ki taraf jaate hon. Do rising hain. Centre ko 7 karo: sirf 9 wala rising hai. Centre par values 3, 6, 9 ki ginti ho to "7 se upar kitne" blocks se seedha mil jaata hai, har corridor dekhe bina.

**Kyun ye example?** Hazaaron corridors wala centre hi wo case hai jo seedha chalna fail karta hai.

### Brute force

Badle hue hall ke har corridor par chalo. Do halls ke paas 45000 corridors hon aur 30000 changes aayen to ye ek billion se zyada steps hain.

### Optimal

2√m se zyada corridor siron wala hall heavy hai, aur aise halls lagbhag √m se zyada nahi. Heavy hall values ki ginti ki do tables rakhta hai, ek un halls ki jinki taraf wo jaata hai aur ek un ki jo uski taraf aate hain, har 100 values ke sum ke saath. Uske change par purani aur nayi value se upar aur neeche ki ginti poochho. Light hall apne corridors par chalta hai. Iske baad har heavy padosi apni ginti purani value se nayi par le jaata hai, ek hi hall wale saare corridors ek step me. Har change lagbhag √m jama √V ka hai.

## Code likho

Input padho, `risingCounts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:rising-corridors-between-halls-run]]

Time complexity O(m + q · √m + (heavy halls) · V), V = 10^4 hai aur extra space O(√m · V + m) hai.

Aam galti: tables sirf light halls ke change par update karna, jisse do heavy halls ek doosre ki purani values rakhte hain.

**Thode hon to chalo, zyada hon to yaad rakho.**

## Samasya

**Kaunsi rows kaunse rules todti hain?**

```text
Input         Output
1             2:age 3:ward 4:fee
2
icu eye
4
30 icu 500
150 eye 200
8 ent 0
45 icu -5
```

Sample 1 mein row 1 theek hai. Row 2 ki age 150 hai, row 3 ka ward ent list mein nahi hai, aur row 4 ki fee -5 hai.

## Samasya samjho

- Saare columns text ki tarah aate hain.
- Ek row kai rules tod sakti hai, aur har toote column ka naam likha jaata hai.
- Jis case mein koi row galat nahi wahan OK print hota hai.

> **Note:** Jo entry padhi na ja sake wo galat gini jaani chahiye.

## Hal tak pahuncho

### Example 1: do galtiyon wali row

Ward icu hai. Row 200 icu free age todti hai, kyunki 200, 120 se upar hai, aur fee bhi, kyunki free digits nahi hai. Report 1:age+fee hai.

**Kyun ye example?** Ye dikhata hai ki ek row par fixed order mein do naam aa sakte hain.

### Brute force

Har row ko seedhe if se check karo. Sahi hai; pandas mein har rule True aur False ka ek column ban jaata hai.

### Optimal

Mark karo ki har rule kahan maana gaya. Age ke liye sirf digits wali entries rakho, convert karo aur 0 se 120 ka between lagao. Ward ke liye isin. Fee ke liye digits wala fullmatch. Phir teeno masks saath chalao aur fail hue naam jodo.

## Code likho

Input padho, `bad_rows` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) per case hai aur extra space O(n) hai.

Aam galti: Age rule ko 0 se kam ya 120 se zyada likhne par har unreadable entry pass ho jaati hai, kyunki missing value se comparison False hota hai.

**Sahi kya hai wo batao, baaki sab galat.**

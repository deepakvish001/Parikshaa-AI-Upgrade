## Samasya

**Range ke har month ka aakhri din, uske litres kya hain, aur entries kitne din pehle band ho gayi?**

```text
Input           Output
1               3
3               2024-04-30 30 2
2024-06-30 40   2024-05-31 0 NaN
2024-04-10 25   2024-06-30 40 0
2024-04-28 5
```

April mein 25 aur 5 litres judte hain, aur 28 tareekh 30 se 2 din pehle hai. May pehli aur aakhri entry ke beech hai, to `0` aur `NaN` ke saath aata hai. June ki entry 30 ki hai, to gap 0 hai.

## Samasya samjho

- Range pehle month se aakhri month tak hai, beech mein koi chhed nahi.
- Notes order mein nahi hain.
- Aakhri din month aur leap year par depend karta hai.

> **Note:** do alag saal ka same month do alag months hain.

## Hal tak pahuncho

### Example 1: khaali April

Entries hain 20 March ko 6 litres aur 2 May ko 4 litres. Bins March, April aur May hain. March 31 par khatam hota hai, to gap 11 hai. April mein entry nahi: total 0 aur gap `NaN`. May mein 4 litres aur gap 29.

**Kyun ye example?** April ki table mein koi row nahi, phir bhi print hona zaroori hai.

### Brute force

Year aur month ke har jode ka total aur sabse bada din rakho, phir calendar mein month dar month chalo. Aakhri din agle month ke shuru se ek din pehle hai. `m` months ke liye `O(k + m)` hai par December par dhyan chahiye.

### Optimal

Dates index hon to `resample("ME")` pehle se aakhri tak har month ka bin banata hai, khaali wale bhi. Khaali bin ka sum 0 hota hai aur sabse badi date `NaT`. Bin ka label asli month end hai, to `end - latest` se gap mil jaata hai, calendar ke rules khud nahi likhne padte.

## Code likho

Input padho, `month_report` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k log k + m) hai aur extra space O(k + m) hai.

Aam galti: har row se month nikaal kar group karna. Tab bina rows wala month report se gayab ho jaata hai.

**`resample` calendar ko follow karta hai, `groupby` sirf maujood rows ko jaanta hai.**

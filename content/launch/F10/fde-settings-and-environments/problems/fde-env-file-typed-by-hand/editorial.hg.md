## Samasya

**Environment ke har text ko uske type ki value banao, ya batao usme kya galat hai.**

```text
Input
1
{"rules": [{"name": "night_mode", "type": "yesno"}, {"name": "refresh_seconds", "type": "whole", "min": 5, "max": 600}, {"name": "language", "type": "choice", "among": ["en", "ta"]}, {"name": "wards", "type": "list"}], "env": {"night_mode": "False", "refresh_seconds": "15 sec", "language": "ta", "wards": "ICU, ward 3"}}

Output
{"troubles": [{"name": "refresh_seconds", "what": "not_whole"}], "values": {"language": "ta", "night_mode": false, "wards": ["ICU", "ward 3"]}}
```

`False` asli `false` banta hai, `15 sec` trouble hai, `ta` allowed hai, aur wards do ki list ban jaate hain.

## Samasya samjho

- `values` mein sirf sahi values hain; galat value ka andaza kabhi nahi lagaya jaata.
- `what` galti ka type batata hai, isliye Ms. Devika ka message apne aap ban jaata hai.
- Haan aur na ke shabd capitals maaf karte hain, choice strict hai.

> **Note:** Libraries bhi ye kaam karti hain; ajeeb texts ka faisla phir bhi tumhara hai.

## Hal tak pahuncho

### Example 1: blood bank ke fridge alarm ki settings

`alarm_minutes` ka rule 1 se 30 hai, aur text ` 030 ` hai. Spaces ke bina `030`, sirf digits, isliye number 30 hai, theek maximum: sahi value. `030m` hota to `not_whole`, aur `31` hota to `out_of_range`.

**Kyun ye example?** Ek hi setting `whole` ke teeno ant dikha deti hai.

### Brute force

Har likhawat ko ek pattern mein rakho aur poora text match karo. Chhota hai aur utna hi fast, aur letter by letter wale test se mel khaata hai.

### Optimal

Rules par order mein chalo. Jo naam nahi hai use chhodo, sire saaf karo, aur type ke hisaab se alag raaste lo. Pehle likhawat dekho, baad mein convert karo, taaki koi conversion chaunkaye nahi. Result do dibbon mein se ek mein daalo.

## Code likho

Input padho, `read_env` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(c) per file, c the letters in env hai aur extra space O(c) hai.

Aam galti: Har anjaan shabd ko na maan lena. Phir `ye` awaaz band kar deta hai aur kisi ko pata nahi chalta.

**Insaan ka likha text pehle check hota hai, convert baad mein.**

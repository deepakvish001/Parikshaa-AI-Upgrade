## Samasya

**Contract ko uske pehle din se gine mahinon mein baanto, aur har ek ka daam lagao.**

```text
Input
1
{"start": "2026-04-10", "last": "2026-06-24", "rates": [{"from": "2026-04-01", "paise": 9000000}]}

Output
[{"from": "2026-04-10", "paise": 9000000, "to": "2026-05-09"}, {"from": "2026-05-10", "paise": 9000000, "to": "2026-06-09"}, {"from": "2026-06-10", "paise": 4500000, "to": "2026-06-24"}]
```

Do poore mahine, aur phir 30 mein se 15 din aadhe rate par.

## Samasya samjho

- Har mahine ka pehla din `start` se nikalta hai, pichhle mahine se nahi.
- Mahine ke aakhri din ka start matlab "aakhri din", koi number nahi.
- Rate mahine ke pehle din tay ho jaata hai.

> **Note:** In rules mein contract alag alag hote hain. Aisa contract maango jo 31 ko shuru hota ho, aur accountant ke saath uske pehle teen bill nikalo.

## Hal tak pahuncho

### Example 1: music school ko kiraye par diya piano

31 May se 3000 mahina, 15 July tak. Mahine 31 May, 30 June aur 31 July ko shuru hote hain. Pehla poora hai, 3000. Doosre mein 31 din hain aur 16 use hue: 48000 / 31 hai 1548.4, isliye 1548.

**Kyun ye example?** Pehle din ka number badalta hai, phir bhi har mahina sahi hai.

### Brute force

Ek ek din chalo aur poocho ki aaj naya mahina shuru hota hai kya. Das saal mein 3650 sawaal, sirf 120 pehle din dhoondhne ke liye.

### Optimal

Helper mahina number `i` ko date banata hai: `start` ke mahine mein `i` jodo, phir us mahine ka aakhri din lo, ya din number ko us tak kaat kar. Poori lambaai ke liye agla pehla din lo, aur us tak ya `last` tak din gino.

## Code likho

Input padho, `rent_bills` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m · r) per case, for m months and r rates hai aur extra space O(m) hai.

Aam galti: Pichhle nateeje mein ek mahina jodna. Ek February baaki poore contract ko khiska deta hai, aur sirf customer ko pata chalta hai.

**Pehli date ko pakka rakho, aur har mahina usi se gino.**

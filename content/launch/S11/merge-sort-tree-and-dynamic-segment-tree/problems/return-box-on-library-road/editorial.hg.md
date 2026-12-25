## Samasya

**Readers ke aane jaane ke beech, box ke liye sabse sasta allowed point aur uski kul paidal doori batao.**

```text
Input     Output
7         2 34
1 2 3     5 34
1 10 2    10 10
1 20 1
2 0 100
2 5 8
1 2 -3
2 0 100
```

Pehle 6 me se 3 readers point 2 par hain, isliye point 2 se 10 tak cost 34 rehti hai. Sabse chhota point 2 hai, aur [5, 8] me 5. Un teeno ke jaane ke baad point 10 par 3 me se 2 readers hain.

## Samasya samjho

- Type 1 event ek point par readers ki ginti badalta hai.
- Type 2 event sirf poochta hai, kuch badalta nahi.
- Box `[a, b]` ke kisi bhi metre par rakha ja sakta hai, wahan bhi jahan koi nahi rehta.

> **Note:** Cost karib 3 × 10^17 tak ja sakti hai, isliye 64-bit number chahiye.

## Hal tak pahuncho

### Example 1: paanch readers

Readers 3, 8, 8, 20 aur 21 par rehte hain. Paanch ka aadha, upar round karke, teen hai. Left se ginne par teesra reader 8 par hai. To 8 best point hai, cost 5 + 0 + 0 + 12 + 13 = 30. Agar sirf [12, 18] allowed ho, to 8 se right jaane par cost badhti hai, isliye 12 lete hain.

**Kyun ye example?** In points ka average 12 hai, phir bhi 8 sasta hai, yaani average galat andaaza hai.

### Brute force

Readers wale har point aur stretch ke dono ends ko try karo, aur har ek ke liye saari doori jodo. 30000 events ke liye bahut slow.

### Optimal

Box ko ek metre right karne par left wale readers cost me judte hain aur right wale ghatte hain. To cost tab tak girti hai jab tak aadhe readers paar na ho jaayein, uske baad kabhi nahi girti. Sabse chhota best point reader number (W+1)/2 ki jagah hai, aur use [a, b] me clamp karne se jawab milta hai. 0 se 10^9 par segment tree har node me readers aur unke points ka jod rakhta hai; node tabhi banta hai jab uske hisse me koi aata hai. Descend karke wo reader dhoondo. p par ya uske left ke count aur sum se cost hai p·left - leftSum, plus baaki ka sum minus p guna baaki ginti.

## Code likho

Input padho, `dropBoxes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:return-box-on-library-road-run]]

Time complexity O(q log C), C = 10^9 hai aur extra space O(q log C) hai.

Aam galti: total / 2 neeche round karna, jo odd total par ek reader pehle ruk jaata hai.

**Sabse achha milne ka point beech wala insaan hai, aur segment tree use dhoond sakta hai.**

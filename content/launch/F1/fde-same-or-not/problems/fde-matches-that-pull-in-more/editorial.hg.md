## Samasya

**Matches ke saath cards ko patients mein jodo, par kisi pakke fact ke khilaaf kabhi nahi.**

```text
Input
1
{"cards": [{"id": 1, "born": 1950}, {"id": 2, "born": 1950}, {"id": 3, "born": null}, {"id": 4, "born": 2012}, {"id": 5, "born": null}], "matches": [[1, 2, 95], [2, 3, 80], [1, 4, 60], [3, 1, 50]], "apart": [[4, 5]]}

Output
{"groups": [[1, 2, 3], [4], [5]], "refused": [[1, 4]]}
```

Pehle do matches se 1, 2 aur 3 ka group banta hai. Teesra 1950 aur 2012 ko saath le aata.

## Samasya samjho

- Match do cards ki baat karta hai par dono groups ke saare cards ka faisla karta hai.
- `None` kisi ke khilaaf nahi hai, par uske group ko saal pata ho sakta hai.
- Kram maayne rakhta hai: mazboot match pehle ho, taaki kamzor match uske raaste mein na aaye.

> **Note:** Refused list front desk ko dikhao. Bade score wala refused match aksar matlab hai ki janm ka saal galat type hua, aur wo theek ho sakta hai.

## Hal tak pahuncho

### Example 1: do parivaaron ke beech camp ka helper

Card 2 mein saal nahi hai. Wo score 90 se 1950 mein judta hai. Card 3 score 85 se 2012 mein. 2 aur 3 ka score 55 wala match seedha saada lagta hai, kyunki dono cards mein saal nahi. Par unke groups mein hai, isliye refuse.

**Kyun ye example?** Yahi ek kamzor match do parivaaron ko jod deta.

### Brute force

Maane hue matches rakho aur har baar dono cards se un par chalo. 3,000 matches par har ek ke liye saare cards par chalna pad sakta hai.

### Optimal

Har card ke liye uska group rakho, ek saajhi list, aur group ke pehle card ke neeche uska saal. Match dono saal milaata hai aur dekhta hai ki chhote group ke kisi card ka apart saathi bade group mein hai ya nahi. Phir chhoti list badi mein jaati hai, isliye ek card thodi hi baar hilta hai.

## Code likho

Input padho, `join_matches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m log m + (n + a) log n), plus the checks of refused matches hai aur extra space O(n + m + a) hai.

Aam galti: Pehle sab jod dena aur baad mein virodh dhoondhna. Tab do saal wala group dikhta hai, par ye nahi ki galat match kaunsa tha.

**Do groups ko ek karne se pehle dono groups se poochho, sirf do cards se nahi.**

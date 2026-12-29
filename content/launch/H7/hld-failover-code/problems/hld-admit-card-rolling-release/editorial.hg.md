## Samasya

**Saare servers ko chhote batches me naye version par le jaao, har batch ke baad dekho ki site pehle se kharab to nahi, aur ho to sab wapas lo.**

```text
Input
2
{"servers":3,"size":2,"extra":5,"least":100,"fails":[],"runs":[[[1,100,2],[1,100,1],[1,100,3]],[[1,100,7],[1,100,7],[1,100,2]],[[1,100,5],[1,100,8],[1,100,8]]]}
{"servers":3,"size":2,"extra":5,"least":100,"fails":[],"runs":[[[1,100,2],[1,100,1],[1,100,3]],[[1,100,7],[1,100,8],[1,100,2]],[[1,100,0],[1,100,0],[1,100,0]]]}

Output
?3 +s1 +s2 ?2 +s3 ?3 = released
?3 +s1 +s2 ?2 -s2 -s1 = rolled back
```

Pehle 2% requests fail hoti thi, aur 5 points aur ki ijaazat hai. 200 me se 14 errors theek 7% hain, isliye release aage badhta hai; 200 me se 15 gate band kar dete hain.

## Samasya samjho

- Pehla measure hi paimana hai. Jis site me hamesha kuch errors hote hain, use uske apne kal se parkha jaata hai.
- Aakhri batch wahi hai jo bacha; use bhi baaki sab jaisa gate milta hai.
- `up`, kaafi requests aur error rate alag alag saboot hain. Inme se koi bhi akela release rok sakta hai.

> **Note:** `least` isliye hai ki 0 requests me 0 errors kuch saabit nahi karte.

## Hal tak pahuncho

### Example 1: dheere badhti kharabi

3 servers lo, `size` 1, har ek par 100 requests, pehle 0 errors aur `extra` 4. `s1` ke baad gate 100 me se 2 dekhta hai. `s2` ke baad wo `s1` par 9 errors aur `s2` par 0 dekhta hai: 200 me se 9 yaani 4.5%, 4% se zyada. `s2` wapas lo, phir `s1`.

**Kyun ye example?** `s2` ka batch saaf tha. Saare naye servers ke measure ne hi dikhaya ki `s1` samay ke saath kharab ho raha hai.

### Brute force

Saare batches ke numbers ek saath dekho aur pehla kharab dhoondo. Purane logs jaanchne ke liye theek hai, par release ke dauraan baad ke numbers abhi hote hi nahi.

### Optimal

Un servers ki ek list rakho jin par naya version try hua, aur server ko install se pehle usme daalo. Gate usi list ko measure karta hai; roll back use aakhir se chalta hai. Rate ke liye dono taraf ko `R`, `r` aur 100 se guna karo: gate khula hai jab `E * r * 100` zyada se zyada `(e * 100 + extra * r) * R` ho.

## Code likho

Input padho, `release` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(servers) per batch hai aur extra space O(servers) hai.

Aam galti: Sirf aakhri batch wapas lena. Pehle ke servers bhi wahi kharab version chala rahe hain; apne gate par unki kismat achhi thi.

**Chhote kadam se aage badho, kal se compare karo, aur wapas jaana ho to poora wapas jaao.**

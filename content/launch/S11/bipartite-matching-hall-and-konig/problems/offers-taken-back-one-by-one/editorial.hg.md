## Samasya

**Shuru me aur har offer wapas hone ke baad sabse zyada bhare roles batao.**

```text
Input     Output
2 2 3 2   2 1 1
1 1
1 2
2 1
2 1
```

Teeno offers ke saath dono roles bharte hain. Offer 2 jaata hai to sirf role 1 maanga ja raha hai, isliye jawab 1. Offer 1 jaane ke baad bhi 1 rehta hai.

## Samasya samjho

- Offers diye gaye kram me sirf hat-te hain, judte nahi.
- Har wapsi ke baad casting poori badal sakti hai.
- Bina role wale actor ko free kehte hain.

> **Note:** Hatana ajeeb hai: use ho raha offer badla ja sake ya nahi, aur badal kisi bhi free actor se shuru ho sakta hai.

## Hal tak pahuncho

### Example 1: teen offers ki ek chhoti line

Offers (1,1), (2,1), (2,2), wapsi ka kram 3, 1. Ulta chalein to pehle sirf offer 2 hai: 1 role. Offer 1 jodo: role 1 pehle se bhara hai, kuch nahi badla. Offer 3 jodo: actor 2 role 2 par jaata hai aur actor 1 role 1 leta hai: 2 roles. Seedhe kram me jawab 2, 1, 1.

**Kyun ye example?** Aakhri joda gaya offer aisa path banata hai jo role wale actor ko bhi hilata hai.

### Brute force

Har wapsi ke baad nayi matching banao. 30000 offers aur 30000 wapsi par ye time limit se bahut bahar hai.

### Optimal

Wapsi ko ulta padho. Har step ek offer jodta hai, aur jawab 0 ya 1 badhta hai. Free actors se alternating paths par jitne actors aur roles pahunch me hain, unhe yaad rakho. Naya offer tabhi kaam ka hai jab uska actor pahunch me ho aur role nahi; tab wahin se search aage badhao. Free role mile to path palto, 1 jodo aur set dobara banao. Ye zyada se zyada 1000 baar hota hai, har baar 30000 kaam. Do rebuild ke beech har offer gine-chune baar hi dekha jaata hai.

## Code likho

Input padho, `rolesAfterDrops` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:offers-taken-back-one-by-one-run]]

Time complexity O(min(a, b) · k) hai aur extra space O(a + b + k) hai.

Aam galti: matching badalne ke baad purane marks rakhna. Wo un paths ke hain jo ab hain hi nahi.

**Jab hatana mushkil ho, to time ulta kar do.**

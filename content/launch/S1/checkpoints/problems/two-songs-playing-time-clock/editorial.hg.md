## Samasya

**Do gaanon ki length jodo aur total ko minutes aur seconds me print karo.**

```text
Input     Output
200 165   6:05
```

Gaane 200 aur 165 seconds ke hain, to total 365 hai. 365 ko 60 se divide karne par 6 milta hai aur 5 bachta hai, to player `6:05` dikhata hai.

## Samasya samjho

- `a` aur `b` dono gaanon ki length seconds me hai.
- Output ek hi text hai jiske beech me colon hai.
- Seconds wala hissa hamesha `00` se `59` ke beech hota hai.

> **Note:** Colon aur do digits bhi jawab ka hissa hain, isliye format bilkul sahi hona chahiye.

## Hal tak pahuncho

### Example 1: do chhote gaane

75 aur 52 seconds ke gaane lo. Total 127 hai. Ek minute 60 seconds ka hai, to 127 me 2 poore minute hain, jo 120 seconds lete hain. 7 seconds bachte hain. Jawab `2:07` hai, 7 se pehle zero ke saath.

**Kyun ye example?** Bache hue seconds ek digit ke hain, isliye zero lagana padta hai.

### Brute force

Seconds ek-ek karke gino aur har 60 ke baad agle minute par jao. Chhote gaanon ke liye chalta hai, par do operations wale kaam me bahut steps lagte hain.

### Optimal

Dono lengths jodo. 60 se integer division poore minutes deta hai. Remainder `total % 60` wo seconds deta hai jo ek minute nahi bharte. Minutes, colon aur seconds print karo. Seconds 10 se kam hon to pehle zero print karo.

## Code likho

Input padho, `playTime` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-songs-playing-time-clock-run]]

Time complexity O(1) hai aur extra space O(1) hai.

Aam galti: `6:05` ki jagah `6:5` print kar dena. Chhoti baat lagti hai, par wo alag time padha jaata hai aur jawab galat mana jaata hai.

**Division badi unit deta hai aur remainder bacha hua hissa.**

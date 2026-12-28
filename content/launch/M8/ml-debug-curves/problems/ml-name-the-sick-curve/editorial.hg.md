## Samasya

**Board ko theek karo taaki jis run ka loss number hi nahi hai use blown kaha jaaye, sahi step ke saath.**

```text
Input               Output
1                   ok 0
4 5 100 2 0.25      blown 3
4 3 2 1.5 1         spiky 3
4 3.5 nan nan nan   flat 0
2 1 3 0.5 0.25
4 3.75 4 3.5 3.75
```

Run 2 ke losses 4 aur 3.5 hain aur phir sirf `nan`. Uska pehla kharab step 3 hai, isliye jawab `blown 3` hai; mila hua board `ok 0` print karta hai.

## Samasya samjho

- Naam kram mein dekhe jaate hain, aur jo pehla baithe wahi final hai.
- Ek `nan` kaafi hai, chahe run baad mein theek lage.
- Flat aur ok runs ka step 0 hai.

> **Note:** Ye galti asli tools mein bhi milti hai: jo alarm poochhta hai "kya ye bahut upar hai?", wo tab chup rehta hai jab number hai hi nahi.

## Hal tak pahuncho

### Example 1: teen chhote runs

Limit 10 hai. Run A mein 5, 4, 12 hain: aakhri loss limit se upar hai, isliye `blown 3`. Run B mein 5, nan, 3 hain. Maximum nan hai, aur `nan > 10` false hai. `loss <= 10` poochhne par haan, nahi, haan milta hai: pehla nahi step 2 par hai, isliye `blown 2`.

**Kyun ye example?** Isme chalne wala case aur na chalne wala case saath saath dikhte hain.

### Brute force

Har run ko step by step padho, har naam ke liye ek baar, aur jo pehla naam baithe wahin ruko. Kaam lagbhag utna hi hai; bas poore arrays ki speed nahi milti.

### Optimal

`nan` ke saath har tulna false hai, isliye "kya ye kharab hai" wali koi jaanch use nahi dekh sakti. Sawaal palat do: har us loss par nishaan lagao jiske liye `loss <= limit` true nahi hai. Nishaan `inf`, badi values aur `nan` teeno ko pakadte hain. Nishaan wala run blown hai, aur nishaanon par `argmax` pehla step deta hai.

## Code likho

Input padho, `read_board` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r · n) hai aur extra space O(r · n) hai.

Aam galti: Sirf naam theek karna. Agar step ab bhi `loss > limit` se dhoonda jaaye to `nan` wale run ko step 1 milta hai.

**Ye poochho ki value theek hai ya nahi, ye kabhi nahi ki kharab hai ya nahi.**

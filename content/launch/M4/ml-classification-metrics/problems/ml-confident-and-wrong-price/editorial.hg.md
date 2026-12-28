## Samasya

**Chances ki list ki keemat do tareeke se nikaalo aur wo row batao jo log loss ko sabse zyada badhati hai.**

```text
Input                  Output
1                      0.414932 0.136667 2
3 0.001000
0.9000 0.2000 0.4000
1 0 1
```

Row 2 ne jo hua use sirf 0.4 diya, baaki ke 0.9 aur 0.8 se kam, isliye wahi sabse mehngi hai, aur dono means ka bada hissa usi se aata hai.

## Samasya samjho

- Log loss clipped chances leta hai, Brier score waise hi chances leta hai jaise diye gaye.
- Index 0 se ginte hain, aur tie mein sabse chhota jeetta hai.

> **Note:** Hamesha 0.5 bolne par Brier score 0.25 aur log loss 0.693 milta hai. Kaam ka app dono se neeche hona chahiye.

## Hal tak pahuncho

### Example 1: ek khet ke do hafte

Chances 0.8 aur 0.1, aur keeda dono baar aaya, `eps` 0.001. Jo hua use 0.8 aur 0.1 mila. Log keematein 0.223144 aur 2.302585 hain, mean 1.262864. Farq ke square 0.04 aur 0.81 hain, mean 0.425. Row 1 sabse mehngi hai.

**Kyun ye example?** Doosri row square se 20 guna mehngi hai, par log se sirf lagbhag 10 guna: dono keematein ek doosre ki copy nahi hain.

### Brute force

Python loop mein rows par chalo. 50,000 rows par bhi steps theek hain, par har step dheema hai, aur har keemat ko apni branch chahiye.

### Optimal

Asli cheez hai jo hua use mila chance. `prob` ki copy clip karo, phir ek condition saari rows ke liye ek saath clipped chance ya ek minus wo chunti hai. Logarithms ke mean ka minus hi log loss hai. Logarithm order nahi badalta, isliye sabse mehngi row ka ye chance sabse chhota hai; 9 decimals tak round karne se 0.3 aur ek minus 0.7 barabar ho jaate hain, aur pehla sabse chhota hi jawab hai.

## Code likho

Input padho, `price_of_chances` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Sirf 0 ke paas clip karna. Tab jo keeda nahi aaya uske liye theek 1 ka chance 0 ka logarithm le leta hai.

**0 ya 1 tabhi bolo jab galat hone ki koi bhi keemat de sako.**

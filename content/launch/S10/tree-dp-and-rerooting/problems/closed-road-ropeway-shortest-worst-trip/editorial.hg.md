## Samasya

**Har sadak ke liye, use band karke ek ropeway lagane ke baad sabse chhota "sabse lamba safar" batao.**

```text
Input   Output
4       2 3 2
1 2
2 3
3 4
```

Saat gaon ki line me doosri sadak band karne par 2 aur 5 gaon ki lines bachti hain. Unke sabse lambe safar 1 aur 4 rides hain, aur beech jodne par sabse lamba safar 4 hota hai.

## Samasya samjho

- Tree ki ek sadak band karne par do tree bachte hain.
- Ropeway unhe phir ek tree bana deta hai.
- Har sadak alag se band hoti hai.

> **Note:** Ek group ke andar ka safar ropeway use nahi karta, to wo waisa hi rehta hai. Paar ka safar ropeway ke sire tak jaata hai, ride leta hai, aur aage badhta hai.

## Hal tak pahuncho

### Example 1: ek lambi poonch wala star

Gaon 1 ke padosi 2, 3, 4 aur poonch 4, 5, 6 lo. 1 se 4 wali sadak band karo. Ek group star hai jiska sabse lamba safar 2, doosra line 4-5-6, wo bhi 2. Har beech apne door ke siron se 1 ride par hai, to paar ka safar 1 + 1 + 1 = 3.

**Kyun ye example?** Isse dikhta hai ki ropeway dono ke beech me lagta hai, band sadak par nahi.

### Brute force

Har sadak ke liye gaon ka har joda aazmao aur poora naksha naapo. Ye lagbhag `n^4` steps hai, 50000 par namumkin.

### Optimal

Sabse lambe safar `D1` aur `D2` ho to sabse accha ropeway dono beech jodta hai, jawab `max(D1, D2, ceil(D1/2) + ceil(D2/2) + 1)`. Sadak ke neeche wala group ek subtree hai, to uski height aur sabse lamba safar neeche se upar ek pass me milte hain. Child `c` ke upar wale group ka sabse lamba safar in me se sabse bada hai: parent ke upar ka pehle se pata value, kisi sibling subtree ke andar ka sabse lamba safar, aur parent par `c` ko chhod kar do sabse lambe haath ka sum, upar wala haath bhi ginkar. Har gaon par teen haath aur do andar ke safar rakhna `c` ko chhodne ke liye kaafi hai.

## Code likho

Input padho, `worstTrips` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:closed-road-ropeway-shortest-w-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sirf do haath rakhna. Jab unme se ek `c` ka ho, to doosra zaroori haath teesra hota hai.

**Rerooting me ek child hatane ke liye jitne best values jodne hain usse ek zyada rakho.**

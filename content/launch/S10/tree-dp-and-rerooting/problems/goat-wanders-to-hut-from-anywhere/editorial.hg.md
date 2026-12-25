## Samasya

**Har start gaon ke liye wo expected time nikaalo jab bakri pehli baar jhopdi par khadi ho.**

```text
Input     Output
3 1       4.000000000 3.000000000 0.000000000
3
1 2 1 1
2 3 1 1
```

Barabar chaudai wali line par aakhri gaon ko beech me jaana hi padta hai, aur beech wala aadhi baar jhopdi jaata hai.

## Samasya samjho

- Pagdandi har gaon me alag se, chaudai ke anupaat me chuni jaati hai.
- Bakri aage peeche chal sakti hai, to walk ki koi sabse badi lambai nahi.
- Jhopdi wale gaon ka jawab 0 hai.

> **Note:** Har gaon ki ek equation se n equations banti hain. Tree ka aakar unhe bina table ke solve karne deta hai.

## Hal tak pahuncho

### Example 1: chaar gaon ki line

Line 1, 2, 3, 4 lo, saari lambai aur chaudai 1, jhopdi 4 par. E1 = 1 + E2, to gaon 2 se E2 = 1 + (E1 + E3) / 2 = 3 + E3. Phir E3 = 1 + (E2 + 0) / 2 se E3 = 5, E2 = 8 aur E1 = 9.

**Kyun ye example?** Har step ek hi baat use karta hai: gaon apne parent ke jawab ki ek line hai.

### Brute force

Gaussian elimination me n³ steps lagte hain. Baar baar average karne me lambe raaste par millions rounds chahiye.

### Optimal

Leaf ke liye E parent ke E ki ek line hai. Agar har child aisi line hai, to unhe parent ki equation me daalo, phir se line milti hai. S ko upar wali pagdandi ki chaudai plus children par chaudai guna (1 − b) ka sum maano. Tab a jama hue minute bata S hai, b upar ki chaudai bata S, aur 1 − b children ka sum bata S. Koi ghataav nahi, to rounding chhoti rehti hai. Root ka parent nahi, to E = a. Baaki neeche bharo.

## Code likho

Input padho, `wanderTimes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:goat-wanders-to-hut-from-anywh-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: parent wali pagdandi ke minute bhoolna, ya 1 − b ko ghataa kar nikaalna.

**Tree par har equation sirf parent ke zariye likhi ja sakti hai.**

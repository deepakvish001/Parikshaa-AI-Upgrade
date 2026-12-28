## Samasya

**Pooche gaye steps par rate batao, jab wo seedhi line mein chadhta hai aur phir aadhe cosine wave ke saath utarta hai.**

```text
Input                  Output
1                      0.000000000000 0.450000000000 0.900000000000 0.500000000000 0.100000000000
5 0.9000 0.1000 4 12
0 2 4 8 12
```

Chadhai 4 steps ki hai aur utraai 8 ki. Step 8 utraai mein 4 steps andar hai, isliye $p$ 0.5 hai aur rate 0.5.

## Samasya samjho

- Utraai `warm` se shuru hoti hai, step 0 se nahi.
- Step `last` aakhri hai, aur use theek `floor` milta hai.
- `last` ke baad kuch nahi hilta.

> **Note:** Wave dono siron par samtal hai. Rate kuch der upar rehta hai, beech mein sabse tez girta hai, aur floor par aaram se baith jaata hai.

## Hal tak pahuncho

### Example 1: chhe steps ki chhoti training

Base 1, floor 0, warm 2, last 6. Step 1 par 0.5. Step 2 par 1. Step 3 par $p$ 0.25 hai aur rate 0.854. Step 4 par 0.5, step 6 par 0, aur step 7 par phir 0.

**Kyun ye example?** Ye har hisse se guzarta hai: chadhai, choti, utraai, ant aur uske baad.

### Brute force

Har step ko alag lo aur `if` se uska hissa chuno. Ye sahi hai, par har step par Python ka ek chakkar lagta hai.

### Optimal

Chadhai aur utraai dono poore array ke liye nikaalo. $p$ ko 0 aur 1 ke beech rakho, taaki `last` ke baad ke har step ko wave ka ant mile, yaani floor. Chadhai ko `warm` se divide karo, ya 1 se jab `warm` 0 ho; wo value kabhi chuni nahi jaati. Phir jahan step `warm` se pehle hai wahan chadhai chuno.

## Code likho

Input padho, `glide_rates` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: $p$ ko 1 se aage badhne dena. Cosine wapas upar mudta hai, aur rate tab chadhta hai jab training ko shaant hona chahiye.

**Schedule ko pehle uske siron par jaancho: step 0, choti, aakhri step, aur uske baad ka ek.**

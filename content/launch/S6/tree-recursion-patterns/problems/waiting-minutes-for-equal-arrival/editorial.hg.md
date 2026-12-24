## Samasya

**Kam se kam minutes jodo taaki har aakhri stop par ek hi time par pahunchein.**

```text
Input       Output
5           5
1 4 7 2 5
```

Doosre stop ke fork ke sides 2 aur 5 ke hain, to chhoti road par 3 minute lagte hain. Upar ke fork me ab 9 aur 7 hain, to 2 minute aur. Total 5 hai.

## Samasya samjho

- Number us stop tak aane wali road ka time hai.
- Roads sirf dheemi ho sakti hain.
- Upar joda gaya minute neeche ke saare aakhri stops ko late karta hai.

> **Note:** Fork ke upar wali road shared hai, isliye wo us fork ke do sides ka farak kabhi theek nahi kar sakti.

## Hal tak pahuncho

### Example 1: farak upar ke fork par

`1 2 9 3` lo. 2 wale stop ke neeche ek hi road hai, to uska side 5 minute leta hai. Doosra side 9 leta hai. Sirf upar ke fork me do side hain, to 4 jodo, sab chhoti side ki upar wali road par.

**Kyun ye example?** Isse dikhta hai ki upar ek jagah jodna poore side ke liye kaafi hai.

### Brute force

Har stop par dono side dobara chalkar sabse lambe time nikaalo. Ye sahi hai, par 10000 stops ki line me lagbhag 50 million steps lagte hain.

### Optimal

Ek fork ke andar dono side barabar khatam hone chahiye, aur sirf chhota wala badh sakta hai. Use sabse upar wali road par badhane ka kharcha theek farak jitna hai, ek hi baar. Zyada badhane ka fayda nahi, kyunki lamba time ghat nahi sakta. Isliye recursion har side ka sabse lamba time lautata hai, fork par `|a - b|` jodta hai, aur road time plus bada side upar bhejta hai. Total 64 bits me rakho.

## Code likho

Input padho, `waitingMinutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:waiting-minutes-for-equal-arri-run]]

Time complexity O(n) hai aur extra space O(h), h is the height hai.

Aam galti: har aakhri stop ko alag se badhana, jisse ek hi shared road ka paisa baar baar lagta hai.

**Har fork par bas farak chukao.**

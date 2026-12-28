## Samasya

**Bachchon ke chances ke logs se us chance ka log nikaalo ki kam se kam ek pura kare.**

```text
Input                                   Output
3                                       -2.876820724518e-01
2                                       -4.999306852819e+03
-0.693147180559945 -0.693147180559945   -1.000000000000e-30
2
-5000 -5000
2
-1e-15 -1e-15
```

Aadhe aadhe do chances 3/4 dete hain, jiska log -0.2877 hai; bahut chhote aur lagbhag pakke cases ko sambhle hue roop chahiye.

## Samasya samjho

- $1 - p_i$ ke logs jode ja sakte hain, kyunki koi bachcha doosre ka chance nahi badalta.
- `0` wala log sum ko `-inf` bana deta hai, aur jawab apne aap 0 ho jaata hai.
- `-inf` wala log sum mein 0 jodta hai: us bachche se farq nahi padta.

> **Note:** Yahi step un models mein aata hai jo poochhte hain "kya inme se koi signal aaya?", jahan har signal ka apna chhota chance hota hai.

## Hal tak pahuncho

### Example 1: ek bachcha, do baar dekha

Ek bachcha lo jiska $l = -50$ hai. Tab $p$ lagbhag 2e-22 hai. $1 - p$ ka log lagbhag -2e-22 hai, aur wahi hamara sum hai. Is sum se hamein 1 minus uske exp ka log chahiye. Exp lagbhag 1 hai, isliye doosra roop sahi hai: 2e-22 ka log, jo phir -50 hai.

**Kyun ye example?** Ek bachche ko apna hi log wapas dena chahiye, isliye ye pakki jaanch hai, aur isme dono roop lagte hain.

### Brute force

Pura karne wale pehle bachche ke hisaab se baanto aur wo chances 400 digits ke saath jodo. Ye sahi hai, par 50,000 bachchon ke liye bahut dheema.

### Optimal

$\log(1 - e^x)$ ke liye ek helper likho jo $-\log 2$ par roop badle. Use har bachche par lagao, jodo, aur phir sum par lagao. Agar sabse bada log -600 se neeche hai to exps rakhne layak nahi rehte. Tab do chances ke products se farq nahi padta, aur $P$ chances ka sum hai: sabse bada log bahar nikaalo, exps jodo aur use wapas rakho.

## Code likho

Input padho, `log_any_finishes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Dono steps mein ek hi roop lagana. Pehle step mein aksar chhote chances aate hain, aur doosre mein 1 ke paas ka number.

**Poochho ki kaunsa number 1 ke paas baitha hai, aur wo roop chuno jo use kabhi store nahi karta.**

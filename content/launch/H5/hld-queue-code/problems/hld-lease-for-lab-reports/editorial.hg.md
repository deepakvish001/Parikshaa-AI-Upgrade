## Samasya

**Reports workers ko udhaar do, samay poora hone par wapas lo, aur sirf abhi ke holder ko report poori karne do.**

```text
Input        Output
11           t1 r1
10           t2 r2
add 0 r1     t3 nothing
add 1 r2     t4 r1
take 2 t1    t2 yes
crash 5 t1   t4 no
take 6 t2    t5 r1
take 11 t3
take 12 t4
ack 14 t2
ack 22 t4
take 22 t5
```

`t1` 2 par `r1` leta hai aur uska worker mar jaata hai. Ye koi nahi batata, par 12 par lease khatam hoti hai aur `t4` ko `r1` milti hai. 22 par `t4` ki lease bhi khatam hoti hai, isliye 22 par uska `ack` mana hota hai.

## Samasya samjho

- Queue ko crash kabhi dikhta nahi. Wo sirf ek khamoshi hai, aur lease us khamoshi ki had tay karti hai.
- Dheema worker bilkul mare hue worker jaisa dikhta hai, isliye wo tab bhi laut sakta hai jab report naye holder ke paas ho.
- Isliye ek report par kaam dobara bhi ho sakta hai; queue ka vaada "kam se kam ek baar" hai, "theek ek baar" nahi.

> **Note:** Timer ki zaroorat nahi. Lease khatam hui ya nahi, ye kisi ke call karne par numbers milakar tay hota hai.

## Hal tak pahuncho

### Example 1: ek dheema worker laut aata hai

`lease` 6 lo. `x` 0 par take number 1 ban kar udhaar jaati hai. 6 par wo free hai aur take number 2 ban kar phir jaati hai. 8 par pehla worker apna `ack` bhejta hai. Report ka sabse naya take 2 hai, receipt kehti hai 1: mana. 9 par doosra worker receipt 2 bhejta hai, aur `x` hat jaati hai.

**Kyun ye example?** Number na ho to dono workers ek hi baat kehte, "`x` poori hui", aur queue unhe alag nahi kar paati.

### Brute force

Log rakho aur har call par har report ki haalat phir se banao. 2000 lines par har call 2000 tak entries padhti hai, aur log kabhi chhota nahi hota.

### Optimal

Reports ko add hone ke order me rakho. Har ek ke saath wo samay rakho jab se wo free hai, aur uske sabse naye take ka number. `take` pehli free report tak chalta hai. `ack` aur `extend` ek hi jaanch karte hain: kya ye sabse naya take hai, aur kya uski lease abhi chal rahi hai? Poori hui report list se nikal jaati hai, isliye state queue jitni hi rehti hai.

## Code likho

Ek `LeaseQueue` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(reports in the queue) for take, O(1) to judge a receipt hai aur extra space O(reports in the queue) hai.

Aam galti: `ack` me sirf report ka naam lena. Tab der se aaya worker wo report hata deta hai jo kisi aur ke paas hai, aur wo doosra worker crash ho jaaye to report kho jaati hai aur use koi kabhi nahi banayega.

**Lease crash ko chhote se intezaar me badal deti hai, aur receipt kal ke holder ko aaj ka faisla karne se rokti hai.**

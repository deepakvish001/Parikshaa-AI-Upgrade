## Samasya

**Har due run ek samay par ek hi worker ko do, aur result sirf us claim se lo jiske paas run ab bhi hai.**

```text
Input                  Output
14                     w1 rates 1
10 5 2                 w2 none
job rates 0 60 -       w1 done
job bills 0 60 rates   w2 bills 2
claim 0 w1             w2 retry
claim 1 w2             w1 none
ok 4 w1                w1 bills 3
claim 5 w2             w1 done
bad 6 w2               w2 none
claim 10 w1            w2 rates 4
claim 11 w1            w1 none
ok 12 w1
claim 59 w2
claim 60 w2
claim 60 w1
```

Pehle `rates` claim hota hai aur `bills` ko uska intezaar karna padta hai. `bills` 6 par fail hota hai aur 11 par phir shuru ho sakta hai. 60 par sirf `rates` taiyaar hai, kyunki `bills` ko `rates` ka run 2 chahiye.

## Samasya samjho

- Lease aisa lock hai jiska ant hai. Mare hue worker ke baad kisi ko safai nahi karni padti.
- Claim number naye claim ko purane se alag karta hai, chahe job bhi wahi ho aur worker bhi.
- Har claim diye jaate hi ek try kharch karta hai, isliye workers ko maarne wala job bhi kabhi rukta hai.

> **Note:** Koi timer nahi chalta. Lease ka ant tabhi dikhta hai jab agli call use `now` se milati hai.

## Hal tak pahuncho

### Example 1: ek worker jo jam gaya

`lease` 10 aur `tries` 3 lo. `w1` ko 0 par `stock` number 1 ke saath milta hai aur wo jam jaata hai. 10 par `w2` ko wo number 2 ke saath milta hai. 12 par `w1` jaagkar ok kehta hai: number 1 purana hai, isliye jawab late hai. 15 par `w2` ok kehta hai, aur run ek hi baar done hota hai.

**Kyun ye example?** Number na hota to `w1` us run ko band kar deta jis par `w2` abhi kaam kar raha hai, aur `w2` ka jawab agle run par lag jaata.

### Brute force

Sirf claims ki list rakho aur har sawaal par usse runs, tries aur zinda claims gino. 2000 lines par ye dheema hai, par jaanch ke liye achha hai.

### Optimal

Har job ka ek record kaafi hai. Claim zinda number set karta hai, ek try jodta hai, aur phir claim ho sakne ka samay lease ke ant par le jaata hai. Failure us samay ko pause ke ant par le jaati hai. Done run tries saaf karta hai aur due time me `every` jodta hai. `finish` ek hi jaanch se shuru hota hai: kya ye number zinda hai, aur kya samay bacha hai?

## Code likho

Ek `Scheduler` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(J) per claim, O(1) per answer, for J jobs hai aur extra space O(J + q) hai.

Aam galti: Agla run pichhle ke khatam hone se ginna. Tab har run apni lambai jitna khisakta hai, aur 06:00 ka job kuch hafton baad 06:20 par aata hai.

**Samay job ko azaad kare, aur number tay kare ki uske liye ab kaun bol sakta hai.**

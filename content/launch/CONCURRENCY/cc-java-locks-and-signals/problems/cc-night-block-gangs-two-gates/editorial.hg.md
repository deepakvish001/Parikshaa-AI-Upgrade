## Samasya

**Gangs aur controller ko report, power cut aur khatam hone par ek doosre ka intezaar kaise karwayein?**

```text
Input        Output
1            cut: reported 3
3 40 25 35   restore: finished 3, early 0, metres 100, faults 0
```

Teeno gangs report karti hain, to cut par `reported 3` aata hai. Unka kaam milkar `100` hota hai, aur restore teeno ke baad aata hai.

## Samasya samjho

- Controller `g` reports ka intezaar karta hai.
- Har gang ek hi ghatna ka intezaar karti hai, power cut.
- Controller phir `g` finishes ka intezaar karta hai, fail ho ya na ho.

> **Note:** gangs ek doosre ka seedha intezaar nahi karti, sirf controller ke cut ka.

## Hal tak pahuncho

### Example 1: ek dheemi gang

`g = 2` lo. Gang A report karke cut par rukti hai. Controller 2 mein se 1 report dekh kar sota hai. Gang B report karti hai, controller jaagta hai, power kaatta hai aur gate kholta hai. A kaam khatam karti hai, par controller finished count par ruka rehta hai jab tak B bhi na kar le. Tabhi power wapas aati hai.

**Kyun ye example?** isme dono gates dikhte hain: ek workers ko rokta hai, ek controller ko.

### Brute force

`reported`, `cutDone` aur `finished` ko `synchronized` mein rakho, aur `while` loops mein `notifyAll` ke saath ruko. Sahi hai, par teen intezaar ke niyam haath se likhne padte hain.

### Optimal

`CountDownLatch` tab tak rokta hai jab tak uska count zero na ho. Reports ke liye count `g` wala, start gate ke liye count `1` wala, aur khatam hui gangs ke liye count `g` wala latch lo. Gang report karti hai, pehle ko count down karti hai, gate par rukti hai, kaam karti hai, aur aakhri ko `finally` mein count down karti hai. Controller reports ka intezaar karta hai, power kaatta hai, gate kholta hai, finishes ka intezaar karke restore karta hai. Latch reset nahi hota, isliye har raat naya object banta hai.

## Code likho

Ek `BlockWork` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(t * g) hai aur extra space O(1) hai.

Aam galti: bina `finally` ke kaam ke baad count down karna, jisse ek fail gang controller ko hamesha rokti hai.

**Ek ka start gate, kai ka done gate, aur count down `finally` mein.**

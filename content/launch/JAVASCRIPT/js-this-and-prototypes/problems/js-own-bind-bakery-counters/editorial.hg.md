## Samasya

**Aisa function kaise banaoge jo hamesha ek hi counter par bill banaye, kuch items pehle se bhare hue?**

```text
Input           Output
2 3             1 1 50 2 1250
bind 0 1 1 40   1 2 90 1 40
run 1 1 10
give 1 2 0
```

Button mein counter 1 aur price 40 hai. 10 ke saath call karne par wo 40 aur 10 ka bill banata hai. Counter 2 par rakhne par bhi bill counter 1 par banta hai.

## Samasya samjho

- `bind` sirf function banata hai; abhi koi bill nahi banta.
- Doosri binding items jodti hai par counter nahi badal sakti.

> **Note:** preset list button ke har use mein wahi rehti hai.

## Hal tak pahuncho

### Example 1: do bindings aur do calls

`bill` ko counter 3 ke saath 2 par bind karo, phir us button ko counter 1 ke saath 8 par. Doosre button ko 5 ke saath call karne par doosra wrapper chalta hai, jo pehle button ko 8 aur 5 aur `this` counter 1 ke saath bulata hai. Pehla wrapper wo `this` phenk deta hai aur counter 3 par `bill` ko 2, 8, 5 deta hai.

**Kyun ye example?** isse dikhta hai ki pehla counter kyun jeet-ta hai aur items ka order kaise bana rehta hai.

### Brute force

Har button ka counter aur poori item list ek table mein rakho. Numbers sahi aate hain par ye aisa function nahi jo doosre object ko diya ja sake.

### Optimal

`myBind` ke andar `this` wahi function hai jise bind kar rahe ho, use save karo. Ek naya function return karo jo saved counter use kare aur apna `this` ignore kare. Wo `original.apply(counter, preset.concat(later))` chalata hai. `concat` naya array banata hai, to `preset` kabhi nahi badhta. Button ko dobara bind karne ke liye alag code nahi chahiye: bahar wala wrapper andar wale ko bulata hai, aur andar wala `this` fix karta hai.

## Code likho

Input padho, `myBind` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total items per call) hai aur extra space O(total preset items) hai.

Aam galti: naye items ko `preset` mein push karna, jisse doosre use mein pehle order ke items bhi aa jaate hain.

**`bind` ek closure hai: function, `this` aur preset items rakho, aur unhe kabhi mat badlo.**

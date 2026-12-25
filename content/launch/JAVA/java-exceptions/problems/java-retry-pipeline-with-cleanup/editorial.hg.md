## Samasya

**Temporary error par retry, final error par rukna aur poore steps undo karna, kaise?**

```text
Input       Output
2           o1 c1 o2 c2 o2 c2
2 3 o go    DONE takes=3
3 2 o o x   o1 c1 o2 c2 o3 c3 u2 u1
            FAILED step=3 tries=1 reason=broken extra=0
```

Scene ek mein step 2 ko do takes lagti hain, to kul teen takes. Scene do mein step 3 pehli take par tootta hai aur step 2 aur 1 undo hote hain, naya pehle.

## Samasya samjho

- `tries` sirf fail hone wale step ki takes ginta hai.
- Fail hua step undo nahi hota; sirf poore hue steps.

> **Note:** `j` take ka kaam ho gaya, phir bhi wo fail hai kyunki band karna fail hua.

## Hal tak pahuncho

### Example 1: glitch ke baad jam

Ek step, limit 2, script `bj`. Take 1 `Glitch` throw karti hai; band karne par `Jam` aata hai, jise Java glitch ke andar rakhta hai. Catch retry karta hai. Take 2 ka kaam hota hai par band karne par `Jam`. Take bachi nahi, to cause ye `Jam` hai, andar kuch suppressed nahi.

**Kyun ye example?** cause aakhri take ka hota hai, pehli ka nahi.

### Brute force

Camera kholo, kaam `try` mein karo, har branch mein band karo, aur band karne ki error `addSuppressed` se khud jodo. Sahi ban sakta hai, par har bhooli branch camera khula chhodti hai ya error kho deti hai.

### Optimal

Steps par loop, uske andar takes par loop. Har take try-with-resources se kholo. Wo kisi bhi `catch` se pehle band karta hai aur band karne ki error ko kaam ki error se khud jodta hai. `catch (Glitch | Jam e)` error rakhta hai aur dobara try karta hai; `catch (Broken e)` rakh kar loop se nikalta hai. Step pass na ho to undo ulte order mein log karo aur rakhi error ko `SceneFailed` mein lapeto.

## Code likho

Input padho, `shoot` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * s * limit) hai aur extra space O(s) hai.

Aam galti: `finally` mein haath se band karna: tab jam glitch ki jagah le leta hai aur report galat reason batati hai.

**try-with-resources ko band karne do, aakhri error rakho, aur ulte order mein undo karo.**

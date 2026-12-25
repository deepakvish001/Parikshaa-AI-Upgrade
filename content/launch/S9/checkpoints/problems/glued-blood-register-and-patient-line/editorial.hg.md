## Samasya

**Do chipki hui strings ko blood groups me kaato, line ke order me patients ko bags do, aur batao kitno ko bag mila aur pehla bacha bag kaunsa hai.**

```text
Input       Output
B+O-A+AB-   2 3
A+A-AB+
```

`A+` patient position 2 wala `O-` bag leti hai, jo sabse pehla fit hone wala hai. `A-` patient ko kuch nahi milta. `AB+` patient position 1 leti hai. To do ko bag mila aur pehla bacha bag position 3 hai.

## Samasya samjho

- Har group apne sign par khatam hota hai, to sign batata hai kahan kaatna hai.
- `AB` ek hi group hai, `A` ke baad `B` nahi.
- Patient sabse pehla fit hone wala bag leti hai, apne group wala nahi.

> **Note:** Group ko ek chhote number me rakh sakte ho: `A` ke liye 1, `B` ke liye 2 aur `+` ke liye 4. Tab bag patient ko tab fit hota hai jab bag me aisa koi bit na ho jo patient me nahi.

## Hal tak pahuncho

### Example 1: sahi group baad me likha gaya

Bags `O-A+` hain aur patients `A+O-`. Pehli patient dono bags le sakti hai, to wo pehle wala, `O-`, leti hai. Doosri patient `O-` hai, aur use sirf `O-` bag fit hota hai. Wo ja chuka, to sirf ek patient ko bag milta hai aur bag 2 bachta hai.

**Kyun ye example?** Universal bag bacha kar rakhte to dono ko mil jaata, par diya hua niyam ye nahi hai. Statement ko theek waise hi follow karo.

### Brute force

Saare bags ek list me rakho aur har patient ke liye use dekho. 100000 bags jo kabhi fit nahi hote aur 100000 patients ho to ye karib 10 billion checks hain.

### Optimal

Groups sirf 8 hain. Bags ki positions ko order me 8 lists me daalo. Har patient ke liye har fit hone wale group ka sabse purana bacha bag dekho, sabse chhoti position lo, aur us list ko aage badhao. Aakhir me 8 fronts me sabse chhoti bachi position doosra jawab hai. Ek patient par karib 8 steps lagte hain.

## Code likho

Input padho, `serveLine` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:glued-blood-register-and-patie-run]]

Time complexity O(n + m) hai aur extra space O(n) hai.

Aam galti: string ko letter letter padhkar sirf aakhri letter rakhna, jisse `AB` ban jaata hai `B`.

**Jab kinds thode hon, to har kind ki alag queue rakho.**

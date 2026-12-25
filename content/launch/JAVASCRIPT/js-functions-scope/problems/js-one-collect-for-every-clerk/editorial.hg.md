## Samasya

**Kaunsa shared function call karne wale clerk mein coins jodta hai aur usi clerk se juda report lautata hai?**

```text
Input             Output
2 4               18
asha 10           asha 18
bala 0            7
collect 1 2 5 3   asha 18
show 1
collect 2 1 7
lend 1 2
```

Asha `collect` call karti hai, isliye `this` Asha hai aur uska total 10 se 18 hota hai. Baad mein report Bala ke object se call hota hai, phir bhi `asha 18` print karta hai.

## Samasya samjho

- Ek hi function har clerk ka kaam karta hai, isliye uske code mein kisi clerk ka naam nahi ho sakta.
- Report do tarah se call hota hai, aur kisi bhi tareeke se uska clerk nahi badalna chahiye.
- Total baad mein padha jaata hai, pehle copy nahi hota.

> **Note:** dono functions ko `this` se ulta bartaav chahiye.

## Hal tak pahuncho

### Example 1: ghoomne wala report

Clerk Charu lo, total 20, jo 1 aur 2 collect karta hai. `collect` ke andar `this` Charu hai, to total 23 ho jaata hai. Lautaye gaye arrow ka apna `this` nahi hai. Jab Dev ka object use call karta hai, wo bahar dekhta hai aur Charu paata hai, to line `charu 23` hai.

**Kyun ye example?** wahan normal function hota to Dev print karta.

### Brute force

`collect` mein `const clerk = this;` rakho aur normal function lautao jo `clerk.name` padhe. Ye sahi hai aur arrows se pehle yahi aadat thi, par ek extra naam chahiye.

### Optimal

`collect` ko `function` se likho, taaki call `clerk.collect(...)` `this` tay kare. Arrow function return karo: wo `this` us `collect` call se leta hai jisne use banaya, aur baad ka koi call tareeka use badal nahi sakta. String arrow ke andar banao, taaki sabse naya total padhe.

## Code likho

Input padho, `collect` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k) per collect hai aur extra space O(1) per report hai.

Aam galti: `collect` ko hi arrow likhna, jisse use clerk dikhta hi nahi; ya normal function lautana jo `this` padhe aur kuch na paaye.

**Caller `this` chune to `function` likho, banane wala chune to arrow.**

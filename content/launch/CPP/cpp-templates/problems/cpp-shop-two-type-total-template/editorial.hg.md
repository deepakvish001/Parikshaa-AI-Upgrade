## Samasya

**Alag type ki do values ko kaise jodo, ek baar natural result type ke saath aur ek baar chune hue type mein?**

```text
Input         Output
4             double 12.50
1 10 2.50     int 4
4 2.50 2.75   text sugarbag
3 sugar bag   double 7.00
6 3 4
```

`10 + 2.50` mein `int` aur `double` mile hain, to result `double` `12.50` hai. `totalAs<int>(2.5, 2.75)` mein dono pehle `2` bante hain, to `4`. Words jud jaate hain, aur `totalAs<double>(3, 4)` `7.00` hai.

## Samasya samjho

- Value se pehle jo type print hota hai wo tumhare function ke return type se aata hai.
- `totalAs` mein conversion jodne se pehle hota hai, aur order badalne se jawab badalta hai.

> **Note:** `R` kisi parameter mein nahi aata, isliye caller ko uska naam dena padta hai.

## Hal tak pahuncho

### Example 1: do aadhe rupaye

`totalAs<int>(1.5, 3.5)` call karo. `R` `int` hai; `A` aur `B` `double` deduce hote hain. Pehle `1.5` banta hai `1` aur `3.5` banta hai `3`, to jawab `4`. Pehle jodte to `5.0` aata aur phir `5`.

**Kyun ye example?** dono order mein ek rupaye ka farak hai.

### Brute force

`total(int, double)`, `total(int, int)`, `total(string, string)` waghera haath se likho. Jo calls socha tha unke liye chalta hai, aur har naye pair ko ek aur function chahiye.

### Optimal

Do type parameters `A` aur `B` entries ko alag hone dete hain. Return type `auto` ho to compiler `a + b` ka type leta hai. Doosre template mein `R` pehle likho: call `totalAs<int>(a, b)` `R` tay karta hai, aur `A`, `B` phir bhi deduce hote hain. Har entry ko `static_cast<R>` se convert karke jodo.

## Code likho

Input padho, `totalAs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: `total` ka return type `A` rakhna, jisse pehli entry poori ho to paise chupchaap kat jaate hain.

**Jo arguments bata dete hain wo deduce hone do, jo nahi bata sakte wo khud likho.**

## Samasya

**Kaunsa method ek chhota fare calculator deta hai jo ek bus ke do numbers yaad rakhta hai?**

```text
Input   Output
10 2    35
20 5    55
2
2 3
2 7
```

Saare sawaal bus `2` ke hain, jiska base `20` aur har kilometre `5` hai. `3` km ka fare `35` hai, aur `7` km ka `55`.

## Samasya samjho

- Method ko doori nahi milti. Doori baad mein `apply` se aati hai.
- Do rules ek saath zinda rehte hain, isliye har ek ko apne numbers chahiye.

> **Note:** `0` km ki ride free nahi hai; uska `base` lagta hai.

## Hal tak pahuncho

### Example 1: do rules saath saath

`fareRule(30, 2)` call karo aur result ko `red` naam do. `fareRule(5, 4)` call karke `blue` naam do. Ab `red.apply(10)` hai `30 + 20 = 50`, aur `blue.apply(10)` hai `5 + 40 = 45`. `blue` banane se `red` nahi badla.

**Kyun ye example?** ye dikhata hai ki method ki har call apne numbers wala naya function banati hai.

### Brute force

Chaar variables rakho aur har sawaal par `if` se chuno. Speed theek hai, par fare ka formula `main` se chipak jaata hai, aur ek bus ka rule kisi doosre method ko de nahi sakte.

### Optimal

Lambda ek function hai jo value ki tarah likha jaata hai. `km -> base + perKm * km` kehta hai: `km` do, ye expression wapas lo. Type `Function<Integer, Integer>` batata hai ki wo `Integer` leta hai aur `Integer` deta hai. Lambda apne aas paas wale method ke parameters use kar sakta hai, aur method ke return ke baad bhi unhe rakhta hai.

## Code likho

Input padho, `fareRule` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: `base` aur `perKm` ko static fields mein rakhna, jisse doosri bus chupchaap pehli ko badal deti hai.

**Lambda wo behaviour hai jise return, store aur baad mein call kar sakte ho.**

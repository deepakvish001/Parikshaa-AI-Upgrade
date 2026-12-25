## Samasya

**Program sirf interface `Plate` jaan kar alag alag plates kaise beche?**

```text
Input          Output
6              1 35
order roti 6   2 24
order chai 2   47
ghee 1         no ghee
ghee 2         no item
order dosa 1   47
bill 1
```

Chhe roti 35 ki hain kyunki ek free hai. Ghee us plate mein 12 jodta hai. Chai ghee mana karti hai, aur `dosa` par `null` aata hai, isliye koi token kharch nahi hota.

## Samasya samjho

- Ek token ek hi plate ka hai, aur ghee sirf usi plate ko badalta hai.
- Factory se `null` ka matlab order accept nahi hua aur koi number use nahi hua.

> **Note:** free roti par bhi ghee lagta hai.

## Hal tak pahuncho

### Example 1: do ek jaise orders

`rice 2` do baar order karo: token 1 aur 2, dono 60. Token 2 par ghee maango: wo 72 ho jaata hai. Token 1 ab bhi 60 hai. Jo factory `rice 2` ke liye ek hi shared object lautaye, wo dono ko 72 dikhayegi.

**Kyun ye example?** ek jaise orders bhi alag objects hone chahiye.

### Brute force

Har plate mein ghee charges ki list rakho aur daam poochhne par use jodo. Ek plate par 100000 commands ho to ye arabon additions hain, bahut slow.

### Optimal

Jo sabme common hai use abstract class mein rakho: ek `price` field, is order ka ghee charge, aur dono methods. Har kind bas apne do numbers constructor ko deti hai. Chai charge 0 deti hai, isliye `ghee()` `false` lautata hai. `Counter.make` word par switch karta hai aur **naya** object lautata hai, ya `null`. Driver `Roti` ya `Rice` ka naam kabhi nahi leta.

## Code likho

Ek `Counter` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: memory bachane ke liye har kind ka ek taiyaar object rakhna; phir plates ka daam saanjha ho jaata hai.

**Factory class ek jagah chunti hai, aur har call naya object banati hai.**

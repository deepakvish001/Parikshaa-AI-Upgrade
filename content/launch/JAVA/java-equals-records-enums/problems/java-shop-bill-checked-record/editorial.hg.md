## Samasya

**Sale galat values kaise mana kare aur `Bat` aur `bat` ko ek item kaise maane?**

```text
Input         Output
4             ok 1000 1
1 Bat 2 500   ok 2000 1
1 bat 2 500   bad qty
2 1 0         Sale[item=bat, qty=2, price=500]
3 1
```

Pehli do lines lowercase ke baad barabar records banati hain, isliye set mein ek sale hai jabki total dono ko ginta hai. Quantity 0 wali copy unhi checks se guzarti hai aur mana hoti hai.

## Samasya samjho

- `Sale` banane ka har raasta constructor chalata hai, isliye `withQty` bhi check hota hai.
- Checks ka order message tay karta hai.

> **Note:** total `int` ki range se bahut aage ja sakta hai.

## Hal tak pahuncho

### Example 1: do spellings

`Glove`, 3 pieces, 40 wali sale banao: constructor ko sirf letters aur sahi numbers milte hain, item `glove` banta hai aur store hota hai. Amount 120 hai. `GLOVE`, 3, 40 banao: wahi record banta hai, to total 240 aur distinct ginti 1 hi rehti hai.

**Kyun ye example?** saaf karne wala step hi equality ko sahi banata hai.

### Brute force

Har sale list mein rakho aur har nayi ke liye list mein dhoondo. Sahi hai, par hazaaron sales par slow.

### Optimal

Bina parameter list ke `Sale { ... }` likho. Bataye order mein throw karo, phir lowercase item parameter mein assign karo. `withQty` bas `new Sale` call karta hai. `Till` `amount()` ko `long` mein jodta hai aur sale `HashSet` mein daalta hai, jo record ke apne `equals` aur `hashCode` use karta hai.

## Code likho

Ek `Sale` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: total ko `int` mein rakhna; kuch dozen badi sales do arab paar karti hain aur number negative ho jaata hai.

**Constructor mein ek baar check karo, phir koi galat object ban hi nahi sakta.**

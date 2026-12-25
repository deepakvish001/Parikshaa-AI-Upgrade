## Samasya

**Kaunsa context manager errors ka ek parivaar chup karta hai aur baaki har error ko jaane deta hai?**

```text
Input                 Output
3                     1 muted 1
glitch 3 ok wire ok   2 clean 1
glitch 2 ok ok        0 muted 2
glitch 1 glitch
```

Pehle check mein ek `ok` hai, phir loose wire. Loose wire `SensorGlitch` hai, isliye chup ho jaati hai aur count 1 ho jaata hai.

## Samasya samjho

- Ek kind khud ko aur apni child classes ko cover karti hai, parent ya sibling ko kabhi nahi.
- Normal khatam hone wala block kuch nahi nigalta, isliye count nahi badalta.

> **Note:** `__exit__` tab bhi chalta hai jab kuch fail nahi hua; tab teeno arguments None hote hain.

## Hal tak pahuncho

### Example 1: sibling error

Battery monitor lo aur readings `ok wire`. Ek achhi reading chalti hai, phir `LooseWire` raise hoti hai. `__exit__` poochta hai `issubclass(LooseWire, LowBattery)`. Dono `SensorGlitch` ke child hain, par ek doosre ka child nahi, isliye jawab False hai aur error program tak jaati hai.

**Kyun ye example?** ek hi parent hona cover hone ke liye kaafi nahi.

### Brute force

Har check ke aas paas saada `try` aur kaun kise cover karta hai uski table bhi yahi lines deti hai. Yahan chal jaata hai, par jahan bhi chup karna ho wahan table aur ginti dohrani padti hai.

### Optimal

Block kisi bhi tarah khatam ho, `__exit__(exc_type, exc, tb)` call hota hai. Agar `exc_type` None nahi hai aur `issubclass(exc_type, self.kind)` sahi hai, to ek jodo aur True return karo, jisse Python error ko handled maanta hai. Baaki har haal mein False. Counter object par rehta hai, isliye blocks ke paar badhta hai.

## Code likho

Ek `Mute` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total readings) hai aur extra space O(1) hai.

Aam galti: class dekhe bina True return karna, jisse patient alarm chhup jaata hai.

**`__exit__` ka True error mita deta hai, isliye soch kar do.**

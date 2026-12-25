## Samasya

**Ek hi ginti wala method riders ke alag alag haan ya na sawaalon ka kaam kaise kare?**

```text
Input        Output
10 20        2
15 30        2
4 4          1
5 12 18 25   3
in
out
both
any
```

Window A `10` se `20` hai, to do ages andar hain aur do bahar. Window B `15` se `30` hai; dono mein sirf `18` aata hai.

## Samasya samjho

- Window ke dono sire shaamil hain.
- Riders list ki entries hain, to ek hi age ke do riders do baar gine jaate hain.

> **Note:** jode hue rules tumhari do windows se tumhare liye bante hain.

## Hal tak pahuncho

### Example 1: ek loop, do rules

Ages `3, 40, 40, 71` lo. Rule `between(40, 70)` kehta hai na, haan, haan, na, to ginti `2` hai. Uska `negate()` kehta hai haan, na, na, haan, to wo ginti bhi `2` hai. Loop nahi badla; sirf rule badla.

**Kyun ye example?** dono `40` wale riders gine jaane chahiye.

### Brute force

Chaar loops likho, har ek apni lambi condition ke saath. Chalta hai, par har naye sawaal ko ek aur loop chahiye, aur window badle to kai jagah badlav karna padta hai.

### Optimal

`Predicate<Integer>` wo lambda hai jo `boolean` deta hai. Ginti wala method use parameter ki tarah leta hai aur har entry par ek baar `test` call karta hai. `between` aisa lambda deta hai jiske paas apne `lo` aur `hi` hain. Phir Java `negate`, `and` aur `or` muft mein deta hai, har ek naya predicate banata hai.

## Code likho

Input padho, `between` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * n) hai aur extra space O(n) hai.

Aam galti: window ka ek sira chhod dena, ya ginne se pehle repeat ages hata dena.

**Sawaal ko loop mein bhejo, har sawaal ke liye naya loop mat banao.**

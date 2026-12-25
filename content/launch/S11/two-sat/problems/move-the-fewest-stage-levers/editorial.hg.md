## Samasya

**Kam se kam levers hilao, kam se kam ek, taaki har rule ab bhi sach rahe.**

```text
Input   Output
4 4     2
1111    1 2
1 -2
2 -1
3 3
4 -1
```

Lever 1 hilane par `1 -2` tootta hai jab tak lever 2 bhi na hile, aur ulta bhi. To 1 aur 2 ek group hain. Lever 3 ka apna rule use hilne nahi deta.

## Samasya samjho

- Jis rule ka aaj sirf ek taraf sach hai wo tabhi toot sakta hai jab us taraf ka lever hile.
- Jiske dono taraf sach hain wo tabhi tootta hai jab dono levers hilein.
- Bina sach taraf wala rule ho hi nahi sakta, kyunki aaj ki setting safe hai.

> **Note:** Aaj ki setting ek tohfa hai: satisfiable hai ya nahi ye tay nahi karna, sirf ye ki kaunse levers saath hil sakte hain.

## Hal tak pahuncho

### Example 1: ek lock wali chain

Saare levers upar, rules `1 -2`, `2 -3`. 1 hilane se 2 aur phir 3 hilana padta hai. 3 hilane se kuch force nahi hota. To jawab sirf lever 3 hai. Agar rule `3 3` jud jaaye to lever 3 lock hai aur har chain usi par khatam hoti hai, to jawab 0 hai.

**Kyun ye example?** Isse dikhta hai ki jawab arrows ke aakhri sire par hota hai, aur lock wala sira pehle sab ko bigaad deta hai.

### Brute force

Badhte size me levers ke saare sets try karo. 50000 levers par ye bekaar hai. Har lever se alag alag arrows follow karna bhi quadratic hai.

### Optimal

Jab kisi rule ka akela sach taraf lever `a` par ho aur doosra lever `b` par, to arrow `a → b`. Hilaya gaya set arrows ke andar band hona chahiye. Band set ke andar ek strongly connected group hota hai jisse koi arrow bahar nahi jaata, aur wo akela bhi band hai. Bade set me mana joda nahi to group me bhi nahi. To jawab mana jode ke bina sabse chhota sink group hai; tie me sabse chhota lever.

## Code likho

Input padho, `smallestChange` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:move-the-fewest-stage-levers-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: ye dekhe bina sabse chhota strongly connected group chunna ki usse koi arrow bahar to nahi, ya do sach taraf wale rules ko ignore karna.

**Ek solution se sabse sasta doosra solution sabse chhota usable sink group hota hai.**

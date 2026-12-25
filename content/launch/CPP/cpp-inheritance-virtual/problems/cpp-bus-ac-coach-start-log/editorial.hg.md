## Samasya

**Teen classes ki chain kaise banayein jismein har level apna hissa log kare?**

```text
Input       Output
2           Vehicle 40
1 40 12     Route 12
2 30 5 22   Total 40
            Vehicle 28
            Route 5
            Cooling 22
            Total 68
```

Pehli coach `Bus` hai, to `Vehicle` aur `Route` print hote hain aur 40 seats judti hain. Doosri `AcBus` hai: `Vehicle` tak 28 seats pahunchti hain, teen lines aati hain aur total 68 ho jaata hai.

## Samasya samjho

- Sabse upar wali class ka constructor pehle chalta hai, sabse neeche wali ka aakhir mein.
- Total `const Vehicle&` se padha jaata hai, isliye wo base hisse mein rakhi seats dekhta hai.

> **Note:** seat wala rule `AcBus` ka hai, isliye sirf wahi class number badalti hai.

## Hal tak pahuncho

### Example 1: ek AC coach

`2 45 81 24` lo. Pehle `AcBus` se kaha jaata hai, par body se pehle wo `Bus(43, 81)` call karta hai. `Bus` apni body se pehle `Vehicle(43)` call karta hai. To pehle `Vehicle 43` print hota hai, phir `Route 81`, aur uske baad `Cooling 24`. Total 43 se badhta hai.

**Kyun ye example?** request chain mein upar jaati hai, aur printing upar se neeche aati hai.

### Brute force

`main` mein kind par `if` lagakar saari lines print kar sakte ho. Ye chalta hai, par har nayi coach type ko saare parents ki lines dobara copy karni padti hain, aur format badle to kai jagah theek karna padta hai.

### Optimal

Har class ko ek kaam do. `Vehicle` seats rakhta hai. `Bus` `: Vehicle(seats)` likh kar route print karta hai. `AcBus` `: Bus(seats - 2, route)` likh kar cooling line print karta hai. Is list mein class apne grandparent ka constructor call nahi kar sakti; wo sirf seedhe parent se baat karti hai.

## Code likho

Ek `AcBus` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: do seats `Bus` ke andar ghatana, jisse har saadi bus bhi chhoti ho jaati hai.

**Values chain mein upar bhejo, aur har class ko sirf apna kaam karne do.**

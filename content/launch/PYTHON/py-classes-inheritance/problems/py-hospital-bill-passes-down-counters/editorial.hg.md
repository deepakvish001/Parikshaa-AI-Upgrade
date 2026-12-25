## Samasya

**Alag alag likhe counters, kisi bhi order mein jude, sab ek baar kaise chalein?**

```text
Input   Output
2       Lab+ Desk Lab-
1 Lab   400
0       Desk
        100
```

`Scan` aur `Pharmacy` ke saath order `Scan`, `Lab`, `Pharmacy`, `Desk` hai. Plus wale marks isi order mein aate hain aur minus wale ulte lautte hain.

## Samasya samjho

- `type(name, parents, {})` wahi hai jo `class Visit(parents): pass` likhna.
- Method order child ko parent se pehle aur listed parents ko listed order mein rakhta hai.

> **Note:** amount lautte waqt badalta hai, to order ka aakhri counter sabse pehle lagta hai.

## Hal tak pahuncho

### Example 1: wahi do counters, ulte

`Tax Pharmacy` ka order Tax, Pharmacy, Desk hai: desk 100 deta hai, pharmacy 250 karta hai, tax 275. `Pharmacy Tax` mein tax pehle 100 par lagta hai aur 110 karta hai, phir pharmacy 260.

**Kyun ye example?** sirf parents ke order se bill badal gaya.

### Brute force

Counters ki list haath se banao, `Lab` listed na ho to use `Scan` ke peeche rakho, `Scan` se pehle `Lab` ko mana karo, phir aakhri se niyam lagao. Har nayi class family ke liye ise dobara likhna padega.

### Optimal

Python ye order khud nikalta hai, jise MRO kehte hain, aur `super()` usi par chalta hai. To har child log karta hai, `super().total(log)` ek baar call karta hai, phir log karke amount badalta hai. `Lab` mein agli class `Pharmacy` ho sakti hai, `Desk` nahi. Jab koi order saare niyam na nibha sake, jaise `Lab` apne child `Scan` se pehle listed ho, to `type` `TypeError` deta hai.

## Code likho

Ek `Desk` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * k) hai aur extra space O(k) hai.

Aam galti: child ke andar `Desk.total(self, log)` call karna. Ek counter wale har test par chalta hai aur chupchaap agle counters gira deta hai.

**`super()` ka matlab line mein agla, parent nahi.**

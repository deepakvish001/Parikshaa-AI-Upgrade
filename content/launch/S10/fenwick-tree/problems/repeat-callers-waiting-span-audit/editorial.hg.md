## Samasya

**Register ke har hisse ke liye, har ghar ke pehle se aakhri call tak ki doori jodo.**

```text
Input           Output
7 4             9 4 1 0
4 2 4 4 2 7 4
1 7
2 5
3 4
5 6
```

Poore register me ghar 4 position 1, 3, 4 aur 7 par call karta hai, to span 6. Ghar 2 position 2 aur 5 par, span 3. Sum 9 hai.

## Samasya samjho

- Position register me entry ki jagah hai, 1 se gini hui.
- Sirf `l..r` ke andar ke calls maayne rakhte hain. `l` se pehle wala call us audit ke liye hai hi nahi.
- Saare audits pehle se pata hain, to unhe kisi bhi kram me jawab de sakte ho.

> **Note:** Span hisse ke andar ke pehle aur aakhri call par tika hai, aur ye `l` aur `r` ke saath badalte hain. Span ko seedha store karna mushkil hai.

## Hal tak pahuncho

### Example 1: ek ghar ke teen calls

Ek ghar position 2, 5 aur 9 par call karta hai. Uska span 9 - 2 = 7 hai, jo (5 - 2) + (9 - 5) hai. Audit 3 se 9 me sirf 5 se 9 wala gap poora andar hai, to jawab 4.

**Kyun ye example?** Isse dikhta hai ki span chhote gaps ki chain hai, aur gap ya to poora andar hai ya ginta hi nahi.

### Brute force

Har audit ke liye `l` se `r` tak chalo aur har ghar ki pehli aur aakhri position yaad rakho. 50000 audits me har ek ke 50000 steps, yaani karib 2.5 billion.

### Optimal

Ek ghar ke padosi calls ka har gap ek pair `(p, i)` hai. Wo tab ginta hai jab `l <= p` aur `i <= r`. Audits ko `r` se sort karo. `i` ko 1 se n tak chalao. Agar `i` wale ghar ne pehle `p` par call kiya tha, to Fenwick tree me position `p` par `i - p` jodo. Ab tree me sirf `i <= r` wale gaps hain, to jawab position `l` se n tak ka sum hai: total minus `l - 1` tak ka prefix.

## Code likho

Input padho, `waitingSpan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:repeat-callers-waiting-span-au-run]]

Time complexity O((n + q) log n) hai aur extra space O(n + q) hai.

Aam galti: gap ko `i` par rakhna. Tab `l` se pehle shuru hone wala gap bhi gin liya jata hai.

**Jab pair ke dono sire andar chahiye, to ek sire par sweep karo aur doosre ke baare me poochho.**

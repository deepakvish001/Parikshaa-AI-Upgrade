## Samasya

**Wo pairs gino jinki doori dono ranges ke andar ho.**

```text
Input       Output
5           6
1 3 1 2 4
1 2
2 3
3 4
4 5
```

Chhah pairs dono ranges maante hain. Jaise dish 1 aur 3 ki doori 2 hai par dono ki range 1 hai.

## Samasya samjho

- Dono shartein milkar kehti hain: doori `min(r[u], r[v])` se badi na ho.
- Doori tunnels ki ginti hai, aur tree lambi line ya bada star ho sakta hai.
- Jawab 800 million ke paas ja sakta hai, to dekho ki number type use rakh sake.

> **Note:** Range 0 kisi doosri dish tak nahi pahunchti.

## Hal tak pahuncho

### Example 1: ek star

Beech ki dish ki range 1 lo aur teen leaves ki ranges 1, 2 aur 2. Beech wali teeno leaves se baat kar sakti hai. Range 2 wale do leaves ki doori 2 hai, wo bhi baat kar sakte hain. Range 1 wala leaf doosre leaves tak nahi pahunchta. Yaani 4 pairs.

**Kyun ye example?** Isse dikhta hai ki chhoti range faisla karti hai.

### Brute force

Har dish se tree chalo. 40000 dishes aur badi ranges ke saath ye karib 5 billion visits hai.

### Optimal

Ek centroid lo. Jis pair ka raasta usse guzarta hai uski doori `d[u] + d[v]` hai. Tukde ki dishes range se sort karo, badi pehle. Jab dish `v` aaye, pehle walon ki range kam se kam `r[v]` hai, to sirf `d[u] + d[v] <= r[v]` bachta hai: pehle wali depths `r[v] - d[v]` tak Fenwick tree ya sorted list se gino. Ek hi branch ke pairs galti se gine gaye, to har branch par wahi ginti chalao aur ghatao. Phir tukdon me recurse karo; karib `log n` levels hain.

## Code likho

Input padho, `talkingPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:operators-who-can-talk-both-wa-run]]

Time complexity O(n log^2 n) hai aur extra space O(n) hai.

Aam galti: ghatana bhool jana, ya ranges ulti disha me sort karna.

**Do values ke minimum wali shart us value se sort karne par aasaan ho jaati hai.**

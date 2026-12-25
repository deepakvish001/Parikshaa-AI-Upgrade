## Samasya

**Kaunsi classes AC coach ko ek hi naam ke do board deti hain aur charges ka total rakhti hain?**

```text
Input    Output
2 5      10 15 10 15
C 10     99 15 99 15
A 10 5   25
s 2      10 10 10 10
r 2 99
s 2
t
s 1
```

AC coach `10` aur extra `5` se banta hai, to uske boards 10 aur 15 padhte hain. Reprint ke baad 99 aur 15. Charge ab bhi 15 hai, aur plain coach ke 10 ke saath total 25 hai.

## Samasya samjho

- `AcCoach` ke ek object mein sach mein `rate` naam ke do variables hain.
- `c.rate` aur `a.rate` alag ho sakte hain jabki `c` aur `a` wahi object hain.

> **Note:** method object mein dhoondha jaata hai, field declared type mein.

## Hal tak pahuncho

### Example 1: ek coach, uske do naam

`A 20 4` lo. `Coach` variable se field 20 hai, `AcCoach` variable se 24. `a 1 50` ke baad doosra 50 padhta hai aur pehla ab bhi 20. `printed()` `Coach` mein likha hai, isliye uska `rate` pehla wala hai.

**Kyun ye example?** wahi akshar `rate` alag classes mein alag storage hain.

### Brute force

Har `t` par sab coaches ka `charged()` call karo. Wo 60000 tak lines mein har ek ke liye 30000 calls hain, bahut slow.

### Optimal

`AcCoach` mein doosra field declare karo aur sirf `charged()` override karo. `Train` mein chalta sum rakho: coach add ho to `charged()` jodo, aur badlav ke aas paas naya charge minus purana jodo. Pattern `get(i) instanceof AcCoach a` AC board tak pahunchata hai.

## Code likho

Ek `Train` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + q) hai aur extra space O(n) hai.

Aam galti: `super.rate = rate + extra` likhna, ya `printed()` override karna, jaise field bhi method ki tarah override hota ho.

**Methods override hote hain, fields sirf chhupte hain.**

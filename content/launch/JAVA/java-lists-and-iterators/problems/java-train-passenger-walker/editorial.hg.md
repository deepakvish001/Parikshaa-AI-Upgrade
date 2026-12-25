## Samasya

**`for`-each loop kai coaches mein faile passengers par kaise chale?**

```text
Input     Output
3 2       30 41 9 END
2 30 41   30 30 41 41 9 -
0         3 80
1 9
F 5
T 2
```

Teen passengers hain. `F 5` isse zyada maangta hai, isliye `END` aata hai. `T 2` mein dono walkers alag alag chalte hain.

## Samasya samjho

- `for`-each loop `iterator()` ek baar call karta hai, phir `hasNext()` aur `next()`.
- Ek saath chalte do walkers position share nahi kar sakte.

> **Note:** `hasNext()` `next()` se pehle kai baar call ho sakta hai.

## Hal tak pahuncho

### Example 1: beech mein khaali coach

Coaches [4], [], [7] lo. Walker coach 0, seat 0 se shuru hota hai aur `next()` 4 deta hai. Agla `hasNext()` dekhta hai ki seat 1 coach 0 ke size ke barabar hai, to coach 1 par jaata hai. Wo khaali hai, to coach 2 par. `next()` 7 deta hai.

**Kyun ye example?** ye dikhata hai ki `if` nahi, `while` chahiye.

### Brute force

`iterator()` ke andar saare passengers ek `ArrayList` mein copy karo aur uska iterator lautao. Jawab sahi hain, par 20000 walkers aur 100000 passengers par do billion values copy hoti hain, chahe har walker ek hi padhe.

### Optimal

Iterator object do fields rakhta hai, coach aur seat. `hasNext()` har khatam coach paar karta hai aur batata hai ki koi coach bacha hai ya nahi; dobara call se kuch nahi badalta. `next()` `hasNext()` call karta hai, false hone par `NoSuchElementException` throw karta hai, warna ek umar lautata hai aur seat badhata hai. Kuch copy nahi hota.

## Code likho

Ek `Rake` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * c + values printed) hai aur extra space O(1) hai.

Aam galti: position `Rake` object mein rakhna, jisse doosra walker pehle ko bigaad deta hai.

**Ek iterator, ek private position, aur maange bina koi kaam nahi.**

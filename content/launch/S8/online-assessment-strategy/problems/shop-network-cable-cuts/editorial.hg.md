## Samasya

**Har cable cut ke baad un machines ko gino jo machine 1 tak nahi pahunch saktin.**

```text
Input     Output
4 4 4     0
1 2       1
2 3       2
3 1       3
3 4
2 4 1 3
```

2-3 cable hatne par bhi ring 1, 2, 3 aur 4 ko jodti hai. Agle teen cuts head office group se ek ek machine hataate hain.

## Samasya samjho

- Cuts pakke hain aur shuru se sab pata hain.
- Jo machines kabhi judi hi nahi thin, wo bhi ginti hain.
- Do cables ek hi jodi ko jod sakte hain.

> **Note:** Saare cuts saath diye hain, to order me jawab dena zaroori nahi.

## Hal tak pahuncho

### Example 1: teen machines ki chain

Cables `1-2` aur `2-3`, cut `1` phir `2`. Ulta: koi cable nahi, jawab 2 (doosre cut ka). `2-3` jodo: 1 ka group ab bhi akela, jawab 2 (pehla cut). Output 2, 2.

**Kyun ye example?** Pehla cut ek saath do machines alag karta hai, to sirf links nahi, group sizes chahiye.

### Brute force

Har cut ke baad machine 1 se dobara search. 50000 cuts guna 50000 cables, 2 billion se zyada steps.

### Optimal

Union-find se groups jodna aasaan hai, todna nahi. To un cables se shuru karo jo saare cuts ke baad bachte hain, phir cuts ko aakhri se pehle chalo. `cut[k]` wapas jodne se pehle network theek wahi hai jo cut `k` ke baad tha: machine 1 ke group ka `n - size` likho.

## Code likho

Input padho, `cutOff` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:shop-network-cable-cuts-run]]

Time complexity O((n + m) α(n)) hai aur extra space O(n + m) hai.

Aam galti: cable jodne ke baad likhna, jisse har jawab ek se khisak jaata hai.

**Jab cheezein sirf hatti hon, to time ulta karo aur sirf jodo.**

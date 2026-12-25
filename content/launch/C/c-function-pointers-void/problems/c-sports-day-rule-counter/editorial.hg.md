## Samasya

**Function pointer ki tarah mile rule ko kitni values paas karti hain?**

```text
Input      Output
3 1        2 41168
40 55 30
1 40
```

Limit 40 hai aur rule "kam se kam" hai. 40 aur 55 paas hain, 30 nahi, isliye ginti 2 hai.

## Samasya samjho

- Aakhri parameter ek function ka address hai; `rule(x, limit)` use call karta hai.
- Haan koi bhi non-zero number hai, hamesha 1 nahi.
- Call chhoot jaaye, do baar ho ya order badle to record badal jaata hai.

> **Note:** tumhara function aise rule ke saath bhi chalna chahiye jo usne kabhi dekha nahi.

## Hal tak pahuncho

### Example 1: bade number se jawab dene wala rule

Values 3 aur 9 lo, "below" rule aur limit 8 ke saath. 3 ke liye rule 5 deta hai, matlab haan. 9 ke liye 0 deta hai, matlab nahi. Ginti 1 hai, 5 nahi.

**Kyun ye example?** jawab jodne par 2 values mein se 5 paas dikhti.

### Brute force

Function ke andar chaaron conditions dobara likh kar unme se chun sakte ho. Par function ko sirf pointer milta hai, to address compare karne padte, aur naya rule aate hi code toot jaata.

### Optimal

Counter zero rakho. Index 0 se n-1 tak har ek par `rule(a[i], limit)` ek baar call karo. Result 0 na ho to ek jodo. Function ko rule ke baare mein kuch nahi pata, yahi callback ka matlab hai: kya check karna hai ye caller tay karta hai, kaise chalna hai ye tumhara loop. Har query mein n calls lagti hain.

## Code likho

Input padho, `countPass` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * n) hai aur extra space O(1) hai.

Aam galti: `count += rule(a[i], limit)` likhna, jo tabhi sahi hai jab har haan theek 1 ho.

**Callback ka haan non-zero hota hai, ek nahi.**

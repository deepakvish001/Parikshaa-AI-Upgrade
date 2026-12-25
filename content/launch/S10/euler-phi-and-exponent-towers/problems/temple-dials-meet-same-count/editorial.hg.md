## Samasya

**Har mandir ke liye wo common dial size batao jisme sabse kam replacements lagein, aur unki ginti.**

```text
Input   Output
2       6 2
2 7 9   4 2
2 5 8
```

Pehle mandir me 7 aur 9 hain. Dono me 6 full jumps hain, to ek ek replacement se dono 6 ban jaate hain. Doosre me 5 aur 8 hain, aur dono 4 bante hain.

## Samasya samjho

- Full jump `k` wo hai jisme `gcd(k, m) = 1` ho.
- Replacements mandir ke saare dials ke mila kar gine jaate hain.
- Har mandir ka jawab alag hai.

> **Note:** Naya size hamesha purane se chhota hota hai, isliye har chain 1 tak pahunchti hai.

## Hal tak pahuncho

### Example 1: 9 aur 16 marks wale dials

9 pehle 6, phir 2, phir 1 banta hai. 16 pehle 8, phir 4, phir 2, phir 1. Dono chains par pehla common size 2 hai. 9 ke liye 2 aur 16 ke liye 3 replacements, kul 5.

**Kyun ye example?** Dono chains ki lambai alag hai, to dono ko ek saath badalne par milne ka point chhoot jaata.

### Brute force

Full jumps ek ek gin kar har chain likho, jo sizes sabhi chains me hain unhe rakho, aur sabse bada lo. Sirf ginti me ek size par karib m steps lagte hain.

### Optimal

Full jumps ki ginti `phi(m)` hai. `m` se `phi(m)` tak edge khincho: ye root 1 wala tree hai. Sabse achha common size saare dials ka lowest common ancestor hai, kyunki gehra milne ka point har dial ka ek replacement bachata hai. Parent hamesha chhota hota hai, to do sizes jodne ke liye bade ko barabar hone tak badlo. phi aur depth ek baar sieve karo; total depths ka jod minus `k` guna milne wale size ki depth hai.

## Code likho

Input padho, `meetDials` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:temple-dials-meet-same-count-run]]

Time complexity O(M log log M + sum of k · log M), M is the largest size hai aur extra space O(M) hai.

Aam galti: dono sizes ko saath saath badalna. Ye tabhi chalta hai jab dono ki depth barabar ho.

**Jo function number ko hamesha chhota karta hai, wo numbers ka tree bana deta hai.**

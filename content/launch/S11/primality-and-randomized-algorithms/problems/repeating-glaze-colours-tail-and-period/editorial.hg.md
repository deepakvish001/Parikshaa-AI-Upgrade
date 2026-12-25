## Samasya

**a^i mod N sequence apne cycle me kab aati hai aur cycle kitni lambi hai, ye nikalo.**

```text
Input   Output
2       2 6
2 36    0 9
4 19
```

a = 2 aur N = 36 = 4 · 9 ke liye, 4 wala hissa a se prime share karta hai aur tile 2 se 0 ho jaata hai. 9 wala hissa 6 length se ghoomta hai. To mu = 2 aur lam = 6.

## Samasya samjho

- `mu` wo tiles ginta hai jo dobara kabhi nahi dikhti.
- `lam` sabse chhoti positive cycle length hai.
- Pehli tile `1 mod N` hai, `a` nahi.

> **Note:** N aur a 10^18 tak hain, aur a 0 ya N se bada ho sakta hai.

## Hal tak pahuncho

### Example 1: do hisse

a = 6 aur N = 40 = 8 · 5 lo. Prime 2, N me 3 baar aur 6 me ek baar hai, to wo hissa tile 3 se 0 hai. Modulo 5, 6 to 1 hai, to length 1. Jawab 3 1.

**Kyun ye example?** Isse dono hisse alag-alag kaam karte dikhte hain.

### Brute force

Matke ek-ek banao aur pehle repeat par ruko. Cycle 10^18 ke aas paas lambi ho sakti hai.

### Optimal

N ko Pollard rho se factorise karo. Jo prime p exponent e ke saath hai aur a me theek v baar hai, uske liye a^i, i = ceil(e / v) se p^e modulo 0 hai. Sabse badi aisi value mu hai. Baaki primes ka modulus aisa hai jahan a invertible hai, to matke shuru se cycle karte hain aur lam wahan a ka order hai. Order us modulus ke Euler phi ko divide karta hai. phi factorise karo, aur har prime factor q ke liye (repeats ke saath), agar a^(L/q) ab bhi 1 ho to L ko q se divide karo.

## Code likho

Input padho, `colourLoop` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:repeating-glaze-colours-tail-a-run]]

Time complexity O(t · N^(1/4) + t · log^4 N) hai aur extra space O(log N) hai.

Aam galti: phi ko hi print karna, ya tail ko exponent e maan lena jabki a me p ek se zyada baar ho.

**Modulus ko khatam hone wale aur ghoomne wale hisson me baanto.**

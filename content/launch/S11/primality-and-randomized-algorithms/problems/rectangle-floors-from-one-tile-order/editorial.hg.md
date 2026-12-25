## Samasya

**Har N ke liye a ≤ b aur a × b = N wale pairs gino, aur unme se jinka koi common divisor nahi.**

```text
Input   Output
4       3 2
12      4 4
30      1 1
7       3 2
18
```

12 ke divisors 1, 2, 3, 4, 6, 12 hain, to teen shapes. 2 aur 6 me 2 common hai, to sirf do unbroken. 30 ke teen alag primes hain aur chaaron pairs unbroken. 7 ka ek shape hai, aur 18 ke teen, jinme 3 by 6 broken hai.

## Samasya samjho

- Shape N ka ek divisor pair hai.
- Unbroken pair me N ki har prime power poori ek side par jaati hai.
- Isliye counts ko sirf N ke exponents chahiye.

> **Note:** d divisors hon to shapes (d + 1) / 2 hain, neeche round karke; perfect square ka d odd hota hai.

## Hal tak pahuncho

### Example 1: ek square aur ek prime

N = 50 lo. Cube root 4 se kam hai. 2 se divide karke 25 milta hai, exponent 1. 25 bacha: prime nahi, par square hai, to ek aur prime, exponent 2. Yani 6 divisors aur 2 primes: 3 shapes, 2 unbroken.

**Kyun ye example?** Bada prime naam se kabhi nahi milta, sirf ye pata chalta hai ki wo do baar hai.

### Brute force

N ke square root tak har side try karo. 10^18 ke paas N ke liye ek hi order me 10^9 steps lagte hain.

### Optimal

10^6 tak ke primes se tab tak divide karo jab tak prime bache hue ke cube root se bada na ho. Ab bache hue me zyada se zyada do prime factors hain. Wo 1 hai, ek prime (2 divisors, 1 prime), prime ka square (3 divisors, 1 prime), ya do primes ka product (4 divisors, 2 primes). Miller-Rabin aur exact integer square root inhe alag karte hain. k alag primes hon to unbroken shapes 2^(k-1) hain, kyunki har prime power ek side chunti hai aur sides badli ja sakti hain. N = 1 ka ek hai.

## Code likho

Input padho, `floorShapes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:rectangle-floors-from-one-tile-run]]

Time complexity O(t · N^(1/3) / log N) hai aur extra space O(N^(1/3)) hai.

Aam galti: ye maan lena ki bacha hua prime hai. Wo 10^9 ke paas ke do primes bhi ho sakte hain.

**Cube root se neeche divide karo; upar sirf pehchaanna hai.**

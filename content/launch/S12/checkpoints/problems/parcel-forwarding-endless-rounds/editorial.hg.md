## Samasya

**Rule `x -> k * x mod n` ke cycles gino aur cycle tak ka sabse lamba raasta nikaalo.**

```text
Input   Output
1       3 1
18 2
```

`n = 18`, `k = 2` me prime 2 common hai aur ek forward leta hai. Baaki hissa 9 hai, jiske divisors 1, 3 aur 9 ek ek round dete hain.

## Samasya samjho

- Offices modulo `n` ke remainders hain.
- Round ek cycle hai; bahar wale offices kisi cycle me jaate hain.
- `n` `10^12` tak hai, isliye offices par ghoom nahi sakte.

> **Note:** Jab `k` aur `n` me common prime ho, to rule offices ka shuffle nahi hota.

## Hal tak pahuncho

### Example 1: ek common prime aur ek odd hissa

`n = 20`, `k = 2` lo. 20 ko 4 aur 5 me todo. 4 wala factor 2 forwards ke baad khatam ho jaata hai. Modulo 5 me 0 akela hai aur 1, 2, 4, 3 saath hain, to 2 rounds aur der 2 hai.

**Kyun ye example?** Isme dono outputs `n` ke alag hisson se aate dikhte hain.

### Brute force

Har office se parcel ko dobara hone tak follow karo. `10^12` offices me ye khatam nahi hoga.

### Optimal

`n = a * b` likho jahan `a` me `k` ko divide karne wale primes hain. `n` me exponent `e` aur `k` me `f` wala prime `ceil(e / f)` forwards me khatam hota hai; sabse badi value hi der hai. Rounds `a` ke multiples par hote hain aur modulo `b` multiplication jaise dikhte hain. `b` ke har divisor `d` ke `phi(d)` offices `ord(d)` length ke rounds banate hain. Modulo `p` ka order `p - 1` ko divide karta hai; `p^j` se `p^(j+1)` par wahi rehta hai ya `p` guna hota hai; alag primes lcm se judte hain.

## Code likho

Input padho, `parcelRounds` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:parcel-forwarding-endless-roun-run]]

Time complexity O(t · (sqrt(n) + D · log n)) hai aur extra space O(D) hai.

Aam galti: maan lena ki modulo `p^2` ka order hamesha modulo `p` ke order ka `p` guna hai.

**Common primes tail banate hain, coprime primes cycle.**

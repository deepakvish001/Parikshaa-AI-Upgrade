## Samasya

**n tak a ke wo multiples gino jo b ke multiple nahi hain.**

```text
Input     Output
100 6 8   12
```

100 tak 6 ke 16 multiples hain. 6 aur 8 ka lcm 24 hai, aur 24 ke 4 multiples hain. To 16 - 4 = 12.

## Samasya samjho

- Practice ke din theek `a` ke multiples hain.
- Physio `b` ke multiples par aata hai.
- Jis din dono hon wo `a` aur `b` ke lcm ka multiple hai.

> **Note:** Lcm hamesha `a` guna `b` nahi hota. 6 aur 8 ka lcm 24 hai, 48 nahi.

## Hal tak pahuncho

### Example 1: practice ke do hafte

n = 20, a = 2 aur b = 6 lo. Practice 10 din hai. Dono din 6, 12 aur 18 par hote hain. To 10 - 3 = 7 din physio ke bina hain.

**Kyun ye example?** Yahan a, b ko divide karta hai, to product se galat lcm aata.

### Brute force

Har practice wale din par jaakar b se check karo. n = 10^9 aur a = 1 ho to ek billion steps, bahut slow.

### Optimal

Practice ke din n // a gino. Remainder wale tareeke se gcd nikaalo, phir lcm = a // gcd * b. n // lcm ghatao.

## Code likho

Input padho, `soloDays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:net-practice-days-without-phys-run]]

Time complexity O(log min(a, b)) hai aur extra space O(1) hai.

Aam galti: n // b ghatana. Isse wo physio wale din bhi hat jaate hain jab practice thi hi nahi.

**Pehle gino, phir sirf overlap hatao.**

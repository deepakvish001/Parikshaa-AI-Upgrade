## Samasya

**Circle ki wo places gino jahan baton kabhi bhi pahunchta hai.**

```text
Input     Output
12 4      6
3 5 3 5
```

Card ka total 16 hai, aur 12 places par ye 4 ka move hai. Har round 0, 4 ya 8 se shuru hota hai, aur prefix sums ki do classes, modulo 4 me 0 aur 3, milkar 6 places deti hain.

## Samasya samjho

- `n` circle ki places ki ginti hai.
- `a` card hai, jo baar baar chalta hai.
- `n` places ya 0 ka move baton ko wahin chhodta hai.

> **Note:** Circle me 10^12 places ho sakti hain, isliye unhe ek ek karke mark nahi kar sakte.

## Hal tak pahuncho

### Example 1: do barabar numbers wala card

`n` = 6 aur card 2 2 lo. Ek round 4 places chalata hai, to `g` = gcd(4, 6) = 2. Prefix sums 0 aur 2 hain, dono modulo 2 me class 0. 3 places wali 1 class hai, to jawab 3.

**Kyun ye example?** Card me 2 numbers hain par class sirf 1. Isse dikhta hai ki repeats modulo `g` hatane padte hain.

### Brute force

Baton tab tak phenko jab tak place aur card position dono repeat na ho. 10^12 places wale circle me karib 10^12 rounds lag sakte hain.

### Optimal

`k` poore rounds ke baad baton `k · S` modulo `n` par hota hai. Ye values theek `g = gcd(S, n)` ke multiples hain. Round ke andar wala scout ek prefix sum plus aisa multiple hota hai. To visited places prefix sums ki modulo `g` classes hain. Har class me `n / g` places hain.

## Code likho

Input padho, `holders` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:baton-throws-around-camp-circl-run]]

Time complexity O(m log n) hai aur extra space O(m) hai.

Aam galti: prefix sums ko modulo `n` compare karna, jisse ek hi class ke do sums do baar gine jaate hain.

**Repeat hoti moves ki list ek bada move plus kuch offsets hai.**

## Samasya

**Sabse kam level batao jo `p/q` kilogram theek dikhayein, ya `-1`.**

```text
Input     Output
1         4
7 80 10
```

Fraction `7/80` pehle se sabse chhote roop me hai. 80 aur 10 ka gcd 10 hai, jisse 8 bachta hai. Phir teen baar gcd 2 hai: 4, 2, 1. Ye chaar level hue.

## Samasya samjho

- `b` batata hai ki har level kitne hisse kaatta hai.
- `n` level wo fractions dikhate hain jinka neeche wala number `b` ke `n` baar guna ko baant-ta hai.
- Jawab `-1` ka matlab hai ki weight kabhi theek nahi dikh sakta.

> **Note:** Base `b` me levels ki ginti point ke baad digits ki ginti hi hai.

## Hal tak pahuncho

### Example 1: base 6 aur neeche wala number 24

`b = 6` ke saath `5/24` lo. 24 aur 6 ka gcd 6 hai, 4 bachta hai. 4 aur 6 ka gcd 2 hai, 2 bachta hai. Ek baar aur 2, 1 bachta hai. To teen level: `6 × 6 × 6 = 216`, aur `216 / 24 = 9`, poora number.

**Kyun ye example?** Yahan 6 me 24 ke dono primes hain, phir bhi ek level kaafi nahi, kyunki 2 teen baar aata hai.

### Brute force

0, 1, 2 aise try karo, aur dekho ki `p` guna `b` ka `n` baar guna `q` se bat-ta hai ya nahi. Saath koshish kaafi hain, par numbers sainkadon digits tak badhte hain.

### Optimal

`p` aur `q` ka gcd kaato. Tab `p/q = m / b^n` theek tabhi hai jab `q`, `b^n` ko baante, kyunki `p` aur `q` me kuch common nahi. Ek level `q` se sirf wahi hata sakta hai jo `b` ke saath common hai, yaani `g = gcd(q, b)`. Use hatao, ek gino, aur dohraao. `n` rounds ke baad hataya gaya hissa `gcd(q, b^n)` hai, jo `n` level zyada se zyada hata sakte hain, to ginti sabse chhoti hai. `q` 1 se bada rehte `g` 1 ho jaye to `q` me aisa prime hai jo `b` me nahi, aur koi level madad nahi karta. Har round `q` ko kam se kam aadha karta hai, to zyada se zyada 50 rounds.

## Code likho

Input padho, `levelsNeeded` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-scale-levels-for-exact-w-run]]

Time complexity O(log² q) per parcel hai aur extra space O(1) hai.

Aam galti: pehla kaatna chhod dena. Tab base 2 me `3/6` namumkin lagta hai, jabki wo aadha hai.

**Fraction base b me tabhi khatam hota hai jab chhote kiye neeche wale number ka har prime b ko baante.**

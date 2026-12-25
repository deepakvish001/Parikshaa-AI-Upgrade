## Samasya

**N tak ke wo din gino jahan a^n ≡ n + c (mod m).**

```text
Input      Output
3 7 0 50   9
```

7 modulo 3 ki powers 3, 2, 6, 4, 5, 1 hain aur phir dohrati hain. Har ek ko n modulo 7 ke saath jodne par 50 tak 9 din milte hain.

## Samasya samjho

- Bell dial `n` par ek repeating pattern se chalta hai jo der se shuru ho sakta hai.
- Calendar dial ka period `m` hai.
- `N` itna bada hai ki har din par nahi ja sakte.

> **Note:** `a` `0` ya `m` ka multiple ho sakta hai.

## Hal tak pahuncho

### Example 1: a = 2, m = 4, c = 0

Powers 2, 0, 0, 0, ... hain, to repeat din 2 se period 1 ke saath shuru hota hai. Din 1 par 2 aur 1 nahi milte. Din 2 se chahiye n ≡ 0 (mod 4), to din 4, 8 wagairah milte hain.

**Kyun ye example?** Isme shuru ki ek value hai jo dobara nahi aati.

### Brute force

Din-din dials milao. N = 10^15 par ye kabhi khatam nahi hoga.

### Optimal

a, a^2, ... me m + 1 steps ke andar koi value dohrati hai; isse pehla repeat din s aur period P milta hai. s se pehle ke din ek-ek dekho. P positions me se har ek par bell value v fix hai, aur chahiye n = first + kP jahan n ≡ v - c (mod m). Yani kP ≡ v - c - first (mod m), jo tabhi solve hota hai jab g = gcd(P, m) right side ko divide kare, aur tab k modulo m / g fix hota hai. (N - first) / P tak ke k gino.

## Code likho

Input padho, `agreeingDays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:almanac-days-two-dials-agree-run]]

Time complexity O(m + log m) hai aur extra space O(m) hai.

Aam galti: maan lena ki powers din 1 se dohrati hain, jo tabhi sach hai jab a aur m me common prime na ho.

**Power sequence ek chhoti poonchh aur phir loop hoti hai; dono ko alag sambhalo.**

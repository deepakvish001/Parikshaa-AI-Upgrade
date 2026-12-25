## Samasya

**Range me wo numbers gino jinke odd divisors ki ginti odd hai.**

```text
Input   Output
2       3
3 10    2
10 20
```

3 se 10 tak lockers 4, 8 aur 9 khule hain. 4 aur 9 square hain, aur 8 square 4 ka do guna hai.

## Samasya samjho

- Locker ko har wo odd number ek baar badalta hai jo use divide karta hai.
- Wo khula tab rehta hai jab odd baar badla ho.
- Range `10^18` tak jaati hai, to ek-ek locker dekhna possible nahi.

> **Note:** Mashhoor locker puzzle me har number aata hai. Yahan even monitor hain hi nahi, to khule lockers ka set alag hai.

## Hal tak pahuncho

### Example 1: locker 18 aur locker 12

18 ke odd divisors 1, 3 aur 9 hain: teen badlav, to khula. 12 ke odd divisors 1 aur 3 hain: do badlav, to band. 18 `2 × 9` hai, aur 9 square hai. 12 `4 × 3` hai, aur 3 square nahi.

**Kyun ye example?** Dono numbers even hain, par faisla sirf odd hissa karta hai.

### Brute force

Range ke har locker ke odd divisors gino. `10^18` lockers ki range me ye kabhi khatam nahi hoga.

### Optimal

`n = 2^a · m` likho jahan `m` odd hai. `n` ke odd divisors `m` ke divisors hain. Divisors jodon me aate hain, sivaaye jab `m` square ho. To `m` square hona chahiye. Tab `n` square hai (`a` even) ya square ka do guna (`a` odd). `x` tak `isqrt(x)` squares aur `isqrt(x // 2)` doubles hain, aur koi number dono nahi. `R` tak ki ginti se `L - 1` tak ki ginti ghata do.

## Code likho

Input padho, `openLockers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lockers-after-odd-monitors-run]]

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: floating point square root lena. `10^18` ke paas wo upar round kar sakta hai aur ek locker zyada gin leta hai.

**Divisor ki parity squares ki baat hai; pehle dekho kaun se divisors sach me ginte hain.**

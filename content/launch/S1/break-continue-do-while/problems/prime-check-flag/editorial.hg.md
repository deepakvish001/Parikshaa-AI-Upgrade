## Samasya

**Kalyani ek locker code `n` type karti hai (1 ≤ n ≤ 10^12). Agar `n` prime hai to `PRIME` chhapo, nahi to `NOT PRIME`. Jawab ek flag me rakho: loop se pehle set karo, pehle divisor par badlo aur `break` karo, aur loop ke baad chhapo. 1 prime nahi hai.**

```text
Input:  49
Output: NOT PRIME
```

Ye problem **flag** pattern ke baare me hai. Ek `d` jo `n` ko divide nahi karta, kuch saabit nahi karta. Har `d` ke fail hone ke baad hi hum "prime" keh sakte hain. Flag wo tareeka hai jisse program us pal ka intezaar karta hai.

## Samasya samjho

**Input.** Ek poora number `n`, yaani code. Starter ne ise pehle hi ek 64-bit box me padh liya hai (C aur C++ me `long long`, Java me `long`).

- Kya `n` 1 ho sakta hai? **Haan.** 1 prime nahi hai: prime ke theek 2 divisors hote hain, aur 1 ka sirf 1.
- Kya `n` 2 ho sakta hai? **Haan.** 2 prime hai, akela even prime.
- Kya `n` kisi prime ka square ho sakta hai, jaise 49? **Haan.** 1 aur 49 ke beech uska akela divisor 7 hai, aur 7 × 7 theek 49 hai.
- Kya `n` bahut bada ho sakta hai? Ye 10^12 tak jaata hai, jiske liye 64 bits chahiye.

**Output.** Ek line: `PRIME` ya `NOT PRIME`, capital letters me, `NOT PRIME` me ek space ke saath.

> **Note:** Number `n ≥ 2` tab prime hai jab 2 se `n - 1` tak koi `d` use divide na kare. `smallest-divisor-break` ki tarah, `d` ko tab tak try karna kaafi hai jab tak `d × d ≤ n`: agar `n = a × b` aur `2 ≤ a ≤ b`, to `a × a ≤ n`, isliye chhota partner `a` hamesha try hota hai.

## Hal tak pahuncho

Flag pattern ke teen step hain:

1. **Loop se pehle**, flag ko wo jawab do jo kuch na milne par doge. Yahan `isPrime = true` ka matlab hai "abhi tak koi divisor nahi mila". Kyunki 1 prime nahi hai, `n = 1` ke liye ise false karo.
2. **Loop ke andar**, jo pehla `d`, `n` ko divide kare, wahan `isPrime = false` karo aur `break` karo. Ek divisor kaafi hai.
3. **Loop ke baad**, flag dekho aur chhapo.

**Udaharan 1:** `49` → `NOT PRIME`

Kyun ye example? Ye pehla sample hai, aur loop condition ka jaal yahi hai. Hum `d = 2` se 6 tak try karte hain: koi 49 ko divide nahi karta. `d = 7` par `7 × 7 = 49 ≤ 49`, to loop ab bhi chalta hai, aur 49 % 7 = 0. Flag false ho jaata hai aur hum `break` karte hain. `d * d < n` ke saath loop 6 par ruk jaata hai aur `PRIME` bolta hai.

**Udaharan 2:** `97` → `PRIME`

Kyun ye example? Ye doosra sample hai. Hum `d` ko 2 se 9 tak try karte hain (kyunki 10 × 10 = 100 > 97). Koi `d` 97 ko divide nahi karta, to flag ko koi nahi chhoota. Loop ke baad wo ab bhi true hai, aur hum `PRIME` chhapte hain.

**Udaharan 3:** `1` → `NOT PRIME`

Kyun ye example? `d = 2` par `2 × 2 = 4 > 1`, to loop kabhi nahi chalta. Agar flag bas true se shuru ho, to program bolega ki 1 prime hai. Isi liye 1 ko loop se pehle apni alag line chahiye.

**Udaharan 4:** `35` → `NOT PRIME`

Kyun ye example? Ye dikhata hai ki loop ke andar faisla kyun nahi karna. `d = 2` par 35 % 2 = 1. Jo code wahin `PRIME` chhap de wo galat hai: 35 = 5 × 7. Flag intezaar karta hai, aur `d = 5` par false ho jaata hai.

| n | Rounds | Mila divisor | Baad me flag | Output |
|---|---|---|---|---|
| 49 | 6 | 7 | false | NOT PRIME |
| 97 | 8 | koi nahi | true | PRIME |
| 1 | 0 | koi nahi | false | NOT PRIME |
| 35 | 4 | 5 | false | NOT PRIME |

**Observations.**

- `break` jawab nahi badalta. Uske bina bhi flag aakhir me false hi hota. `break` sirf samay bachata hai: 10^12 ke paas ka even `n` 1 round me ruk jaata hai.
- Flag do jagah false hota hai (1 ke liye, aur divisor par), par kabhi wapas true nahi hota.
- 10^12 ke paas ke prime par loop lagbhag 10^6 rounds chalta hai, jo jaldi ho jaata hai.

### Brute force

1 se `n` tak `n` ke saare divisors gino. Prime ke theek 2 hote hain.

```text
READ n
count ← 0
FOR d FROM 1 TO n:
    IF n MOD d = 0 THEN count ← count + 1
IF count = 2 THEN PRINT "PRIME" ELSE PRINT "NOT PRIME"
```

Isme na flag chahiye na `break`, aur ye 1 ko bhi apne aap sahi karta hai (1 ka 1 divisor hai). Chhote `n` ke liye ye achha check hai. 10^12 ke paas ke `n` ke liye ise lagbhag 10^12 rounds chahiye, jo bahut dheema hai.

### Optimal

```text
READ n
isPrime ← true
IF n = 1 THEN isPrime ← false
d ← 2
WHILE d × d ≤ n:
    IF n MOD d = 0 THEN
        isPrime ← false
        BREAK
    d ← d + 1
IF isPrime THEN PRINT "PRIME" ELSE PRINT "NOT PRIME"
```

**Ek galat mod: flag ko false se shuru karna.** Kuch code upar `isPrime = false` likhta hai aur divisor par phir se false karta hai. Ise kabhi koi true nahi karta, to har input `NOT PRIME` chhapta hai, 97 bhi. Shuruaati value "kuch nahi mila" wala jawab honi chahiye, aur prime check ke liye wo true hai.

**Ek aur galat mod: loop ke andar faisla.** "agar `n % d == 0` to `NOT PRIME` chhapo, warna `PRIME` chhapo" jaisa code ek `d` ke baad hi jawab de deta hai. 35 ke liye ye `d = 2` par `PRIME` bolta hai. Search loop ke andar se haan wala jawab kabhi mat chhapo; loop khatam hone tak ruko.

> **Note:** Jo flag dobara use hota hai, jaise kisi program me jo ek ke baad ek kai numbers check kare, use har nayi search se pehle phir se set karna zaroori hai. Pichhle number se false bacha flag agle prime ko bhi non-prime dikhata hai.

## Code likho

Submit karne se pehle ye check karo:

- Kya loop se pehle flag true hai, aur `n = 1` ke liye false?
- Kya `d` 2 se shuru hota hai, aur `d` 64-bit hai?
- Kya condition `d * d <= n` hai, taaki 49 ko 7 par pakda jaaye?
- Kya flag false karne ke theek baad `break` hai?
- Kya print loop ke baad hai, andar nahi?
- Kya words theek `PRIME` aur `NOT PRIME` hain?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample `49` par code ka dry run karte hain.

[[visual:prime-flag-dry-run]]

| d | d × d | 49 % d | isPrime |
|---|---|---|---|
| 2 | 4 | 1 | true |
| 3 | 9 | 1 | true |
| 4 | 16 | 1 | true |
| 5 | 25 | 4 | true |
| 6 | 36 | 1 | true |
| 7 | 49 | 0 | false, `break` |

`break` ke baad flag false hai, to `NOT PRIME` chhapta hai.

**Time complexity (samay) kya hai?** Sabse bure case me O(√n), jab `n` prime ho: 10^12 ke liye lagbhag 10^6 rounds. Jab `n` ka koi chhota divisor ho, to `break` jaldi aata hai. Brute force O(n) hai.

**Space complexity kya hai?** O(1): bas `n`, `d` aur flag.

> **Note:** Python me bhi flag ek `bool` hai: `is_prime = True`. Python me `do-while` nahi hota, par is loop ko uski zaroorat nahi: `while d * d <= n` loop 0 baar bhi chal sakta hai, aur 1 se 3 tak ke `n` ke liye use 0 baar hi chalna chahiye.

**Aam galtiyan.**

- 1 ko prime kehna, kyunki loop kabhi nahi chalta aur flag true reh jaata hai.
- Flag ko false se shuru karna, to har number `NOT PRIME` aata hai.
- `d * d < n` likhna, to 49 aur 999966000289 `PRIME` aate hain.
- Ek `d` ke baad loop ke andar print karna.
- `int` `d`, jiska `d * d` bade primes par overflow hota hai.

**Related problems.** `smallest-divisor-break` wahi loop hai, par haan/na flag ki jagah khud divisor rakhta hai. `first-negative-position` ek flag (ya "abhi tak nahi mila" wali value) se yaad rakhta hai ki pehla negative number kahan tha.

**Interview follow-up.** 10^6 tak ke saare primes kaise gino? Har number ko is loop se check karna chalta hai, par dheema hai. Ek tez idea ek table me 2, 3, 5 aur aage ke multiples kaat deta hai; iske liye array chahiye, jo aage aata hai.

**Flag ko "prime" par set karo (par 1 ke liye false), `d` ko tab tak chalao jab tak `d * d <= n`, pehle divisor par flag false karke `break` karo, aur faisla sirf loop ke baad karo.**

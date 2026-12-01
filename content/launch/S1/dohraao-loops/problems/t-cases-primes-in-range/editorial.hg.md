## Samasya

**Mr. Mohapatra `T` sawaal poochhte hain (1 ≤ T ≤ 10^4). Har sawaal 2 numbers `a` aur `b` deta hai (1 ≤ a ≤ b ≤ 10^6). Har sawaal ke liye chhapo ki `a` se `b` tak, dono shaamil, kitne prime numbers hain. Saari ranges ki kul lambai, yaani (b − a + 1) ka sum, zyada se zyada 10^5 hai.**

```text
Input:  2
        1 10
        14 20
Output: 4
        2
```

Ye loops revision ki aakhri problem hai, aur ye teen ideas milati hai: ek `T`-case loop jisme har case me count reset hota hai, ek range par loop, aur flag aur `break` wala prime test.

## Samasya samjho

**Input.** Line 1 me `T` hai. Phir `T` lines aati hain, har ek me `a` aur `b`. Starter khaali hai, isliye sab kuch aap khud padhte ho.

- Prime kya hai? Aisa poora number jiske bilkul 2 divisors hon, 1 aur khud wo. 2, 3, 5, 7 aur 11 prime hain.
- Kya 1 prime hai? **Nahi.** Iska sirf 1 divisor hai. Isliye range `1 1` me 0 primes hain. Ye classic trap hai.
- Kya 2 prime hai? **Haan.** Ye akela even prime hai.
- Kya `a` aur `b` shaamil hain? **Haan.** `1 10` me primes 2, 3, 5 aur 7 hain: 4.
- Kitna kaam hai? Har range ka har number ek baar test hota hai. Sum-of-lengths wali line kehti hai ki kul milakar zyada se zyada 10^5 numbers hain. Har test √x tak divisors try karta hai, jo zyada se zyada 1000 hai.

**Output.** `T` lines; line `i` sawaal `i` ka count hai. Jis range me koi prime nahi, wo `0` chhaapti hai.

> **Note:** Yahan values aaram se `int` me aati hain: `x` zyada se zyada 10^6 hai, aur `d * d` bhi lagbhag 10^6 tak. Har problem ko `long long` nahi chahiye. Bounds check karo, phir chuno.

## Hal tak pahuncho

Problem ko teen loops me todo, ek ke andar ek:

1. **Case loop** `T` baar chalta hai. Har round `a` aur `b` padhta hai, `count = 0` set karta hai, aur end me `count` chhaapta hai.
2. **Range loop** `x` ko `a` se `b` tak chalata hai.
3. **Divisor loop** ek `x` ko test karta hai: jab tak `d * d <= x` hai, `d = 2, 3, …` try karo. Jo pehla `d` `x` ko divide kare, wahan `x` prime nahi hai: flag false karo aur `break`.

Divisor loop se pehle `x < 2` ko `continue` se chhod do, kyunki 1 prime nahi hai.

√x par kyun rukna? Agar `x = p × q` ho aur dono factors √x se bade hon, to unka product `x` se bada hoga. Isliye har composite `x` ka ek divisor √x se bada nahi hota.

**Udaharan 1:** `1 10` → `4`

Kyun ye example? Ye pehle sample ka pehla sawaal hai. Range 1 se shuru hoti hai, isliye jo program "1 prime nahi hai" bhool jaata hai wo 5 chhaapta hai.

**Udaharan 2:** `14 20` → `2`

Kyun ye example? Ye pehle sample ka doosra sawaal hai. Primes 17 aur 19 hain. Agar `count` reset nahi hota, to ye line 6 chhaapti hai (pehle ke 4 + 2).

**Udaharan 3:** `24 28` → `0`

Kyun ye example? Ye doosre sample me hai. 25 = 5 × 5 ek square hai, aur 1 ke alawa iska akela divisor 5 = √25 hai. `d * d < x` wala loop kabhi `d = 5` try nahi karta, isliye 25 ko prime maan kar 1 chhaapta hai.

**Udaharan 4:** `999983 999983` → `1`

Kyun ye example? 999983 10^6 se neeche sabse bada prime hai. Divisor loop bina `break` ke `d = 999` tak poora chalta hai, lagbhag 1000 tries. Ye sabse dheema single number hai.

| x | try kiye divisors | pehla divisor | prime? |
|---|---|---|---|
| 1 | koi nahi, chhoda | — | nahi |
| 9 | 2, 3 | 3 | nahi |
| 17 | 2, 3, 4 | koi nahi | haan |
| 25 | 2, 3, 4, 5 | 5 | nahi |

**Observations.**

- `break` sirf divisor loop chhodta hai. Range loop agle `x` ke saath chalta rehta hai.
- Zyada tar numbers prime nahi hote aur jaldi ruk jaate hain. Even numbers `d = 2` par rukte hain. Sirf primes poora divisor loop chalate hain.
- `count` ek sawaal ka hai, isliye wo case loop ke andar declare hota hai.

### Brute force

Har `x` ke **saare** divisors gino, `d` aur `x / d` ki jodiyon me √x tak, bina jaldi ruke. `x` ko prime tab kaho jab uske bilkul 2 divisors hon.

```text
READ T
REPEAT T TIMES:
    READ a, b
    primes ← 0
    FOR x FROM a TO b:
        divisors ← 0
        FOR d FROM 1 WHILE d × d ≤ x:
            IF x % d = 0: add 1 (if d × d = x) or 2 to divisors
        IF divisors = 2: primes ← primes + 1
    PRINT primes
```

Ye definition ko shabd ba shabd follow karta hai, aur 1 apne aap sahi aata hai (1 divisor). Par ye kabhi jaldi nahi rukta, isliye har number lagbhag √x steps leta hai. 10^6 ke paas ye optimal code se lagbhag 10 guna dheema hai.

### Optimal

```text
READ T
REPEAT T TIMES:
    READ a, b
    count ← 0                (a fresh one for this question)
    FOR x FROM a TO b:
        IF x < 2: CONTINUE
        isPrime ← true
        FOR d FROM 2 WHILE d × d ≤ x:
            IF x % d = 0:
                isPrime ← false
                BREAK
        IF isPrime: count ← count + 1
    PRINT count
```

**Ek galat mod: case loop ke upar `int count = 0;`.** Sawaal 1 sahi hai. Sawaal 2 se, har count me pichhle saare sawaalon ke primes bhi hote hain. Pehla sample `4` aur `6` chhaapta hai.

**Ek aur galat mod: `x < 2` check nahi.** `x = 1` ke liye divisor loop bilkul nahi chalta, kyunki `2 * 2 <= 1` false hai. Flag true rehta hai, aur 1 prime gina jaata hai.

> **Note:** Jo flag true se shuru hota hai aur sirf loop ke andar badalta hai, wo har us input ke liye "true" hai jahan loop zero baar chale. Hamesha poochho ki kaun se inputs loop chhod dete hain. Yahan wo `x = 1` hai, aur use apna rule chahiye.

## Code likho

Submit karne se pehle ye check karo:

- Kya `count` case loop ke andar `= 0` ke saath declare hai?
- Kya `x < 2` chhoda jaata hai, taaki 1 na gine?
- Kya divisor condition `d * d <= x` hai, `<=` ke saath?
- Kya `break` sirf divisor loop rokta hai?
- Kya range loop `a` aur `b` dono shaamil karta hai?
- Kya samples `4 2` aur `0 1 0` chhaapte hain, har line me ek?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample par code ka dry run karte hain.

[[visual:primes-range-dry-run]]

| tc | a | b | mile primes | chhapa count |
|---|---|---|---|---|
| 1 | 1 | 10 | 2, 3, 5, 7 | 4 |
| 2 | 14 | 20 | 17, 19 | 2 |

Sawaal 2 ki shuruaat me `count` phir 0 hai. Isiliye line 2 2 hai, 6 nahi.

**Time complexity (samay) kya hai?** O(S × √M), jahan S range lengths ka sum hai (zyada se zyada 10^5) aur M sabse bada `b` (zyada se zyada 10^6). Bilkul worst case me ye zyada se zyada 10^5 × 1000 = 10^8 hai, par `break` ise bahut chhota kar deta hai: zyada tar numbers kuch tries ke baad ruk jaate hain. Sabse bhaari test, 10^6 ke theek neeche ke 10^5 numbers, par code lagbhag 9 × 10^6 tries karta hai, Python me bhi ek second se kaafi kam.

**Space complexity kya hai?** O(1): kuch poore numbers aur ek flag.

**Interesting observations.**

- 1 se 10^5 tak 9592 primes hain, aur 900001 se 10^6 tak 7224. Numbers badhne par primes dheere dheere kam hote hain.
- Sum-of-lengths ka vaada hi ise fast rakhta hai. Uske bina `1 1000000` ke 10^4 sawaal matlab test karne ko 10^10 numbers.

**Common mistakes.**

- Har sawaal ke liye `count` reset na karna.
- 1 ko prime ginna.
- `d * d < x` likhna, jo 4, 9, 25 aur 49 jaise primes ke squares chhod deta hai.
- `break` likh kar sochna ki ye range loop bhi chhod dega.
- Sirf 1 se upar shuru hone wali ranges se test karna.

> **Note:** Prime counter ke achhe haath ke tests hain `1 1`, `2 2`, prime ke square wali range jaise `24 28`, aur lagaatar 2 sawaal. Ye chaar upar ki list ki har galti pakad lete hain.

**Related problems.** `primes-count-trial` usi flag aur `break` se 1 se `n` tak ke primes ginti hai. `t-cases-is-prime` har case me ek number test karti hai. `prime-check-flag` flag ke saath ek number ka prime test hai.

**Interview follow-up.** Agar 10^5 sawaal hon, har ek poori range `1 1000000` par? Har sawaal ke liye har number phir se test karna bahut dheema hai. Iski jagah 10^6 tak ke primes ek baar sieve se mark karo, aur har number tak primes ka running count rakho. Tab har sawaal ek subtraction hai. Iske liye arrays chahiye, jo agle stage me aate hain.

**`count` ko case loop ke andar reset karo, `x < 2` chhodo, `d * d <= x` tak divisors try karo, aur `break` ko sirf divisor loop rokne do.**

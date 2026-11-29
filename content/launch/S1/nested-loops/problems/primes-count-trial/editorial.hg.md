## Samasya

**Chinmay ki gali ke ghar 1 se `n` tak numbered hain (1 ≤ n ≤ 30000). Har prime number wale ghar ko solar lamp milta hai. Kitne lamp chahiye, wo chhapo: 1 se `n` tak ke primes ki ginti. Bahar wala loop numbers par chalta hai, aur andar wala loop har ek ko test karta hai.**

```text
Input:  10
Output: 4
```

Aap pehle se jaante ho ki 1 number ko prime ke liye kaise test karte hain: ek flag, divisors par ek loop, aur ek `break`. Ab wo poora test ek aur loop ki body ban jaata hai. Ye nested loop ki sabse aam shakal hai: "har item ke liye ek chhoti search karo".

## Samasya samjho

**Input.** 1 poora number `n`, aapke liye pehle se padha hua.

- Kya 1 prime hai? **Nahi.** Prime ke bilkul 2 divisors hote hain, aur 1 ka sirf 1. Isliye bahar wala loop 2 se shuru hota hai, aur `n = 1` ke liye jawab 0 hai.
- Kya 2 prime hai? **Haan.** Ye akela even prime hai. Iska andar wala loop chalta bhi nahi, kyunki 2 × 2 = 4, 2 se zyada hai.
- Jawab kitna bada hai? `n = 30000` ke liye 3245 primes hain. Ye `int` me aaram se samata hai.
- Kaunse divisors try karne hain? Sirf wo `d` jinme `d × d ≤ x`. Agar `x = a × b` hai aur dono 1 se bade hain, to `a` aur `b` me chhota wala zyada se zyada √x hai, isliye wo isi range me mil jaata hai.

**Output.** Count wali 1 line.

> **Note:** Range `d × d ≤ x` andar wale loop ko chhota rakhti hai. `x = 29989` ke liye ye `d` ki zyada se zyada 172 values try karta hai, 29987 nahi.

## Hal tak pahuncho

Pehle 1 number ka prime test likho, aur use akele check karo. Phir use `x` ke loop me lapeto. Bahar wale loop ka har round poochhta hai "kya ye `x` prime hai?", aur andar wala loop jawab deta hai.

**Udaharan 1:** `10` → `4`

Kyun ye example? Ye pehla sample hai. Isme har tarah ka round hai: 2 aur 3 jaise primes, jahan andar wala loop kuch nahi paata; 4 jaise even numbers, jahan wo `d = 2` par turant break hota hai; aur 9, jahan wo sirf `d = 3` par break hota hai, jo square root hai.

**Udaharan 2:** `1` → `0`

Kyun ye example? Ye doosra sample hai. 2 se 1 tak ka bahar wala loop 0 baar chalta hai. Agar aap bahar wala loop 1 se shuru karo, to `x = 1` ka andar wala loop bhi 0 baar chalta hai, flag true reh jaata hai, aur 1 galti se gin liya jaata hai.

**Udaharan 3:** `25` → `9`

Kyun ye example? Ye 25 = 5 × 5 par khatam hota hai. 25 ka akela chhota divisor 5 hai, aur 5 × 5 = 25. `d × d < x` ke saath loop `d = 4` par ruk jaata hai, 5 chhoot jaata hai, aur 25 prime kehlata hai.

**Udaharan 4:** `30000` → `3245`

Kyun ye example? Ye sabse bada input hai. Ye check karta hai ki program kaafi tez hai, aur sirf ek baar set hone wale flag ko pakadta hai: aisa program yahan 2 chhapta hai.

| n | n tak ke primes | Count |
|---|---|---|
| 10 | 2, 3, 5, 7 | 4 |
| 1 | koi nahi | 0 |
| 25 | 2, 3, 5, 7, 11, 13, 17, 19, 23 | 9 |

**Observations.**

- Flag sirf abhi wale `x` ke baare me hai. Isliye har naye `x` ke liye use phir se true set karna hoga.
- `break` sirf andar wala loop chhodta hai. Yahan humein bilkul yahi chahiye: bahar wale loop ko agle number par jaana hai.
- Jo numbers prime nahi hain, unme se zyada tar bahut jaldi break hote hain, aksar `d = 2` ya `d = 3` par. Sirf primes andar wala loop aakhir tak chalate hain.

### Brute force

1 se `x` tak saare `d` try karke `x` ka har divisor gino. Phir `x` prime hai jab divisor count bilkul 2 ho.

```text
READ n
count ← 0
FOR x FROM 1 TO n:
    divisors ← 0
    FOR d FROM 1 TO x:
        IF x MOD d = 0 THEN divisors ← divisors + 1
    IF divisors = 2 THEN count ← count + 1
PRINT count
```

Ye simple hai, aur 1 ko bhi apne aap sahi karta hai, kyunki 1 ka sirf 1 divisor hai. Par andar wala loop `x` baar chalta hai, to kul milakar ye lagbhag `n × n / 2` baar chalta hai. `n = 30000` ke liye ye lagbhag 4.5 × 10^8 steps hain: bahut zyada dheema.

### Optimal

Jitna jaldi ho sake ruko, 2 tareekon se: sirf `d × d ≤ x` try karo, aur pehle divisor par `break` karo.

```text
READ n
count ← 0
FOR x FROM 2 TO n:
    isPrime ← true                       (reset for every x)
    FOR d FROM 2 WHILE d × d ≤ x:
        IF x MOD d = 0 THEN isPrime ← false, BREAK    (leaves the d loop)
    IF isPrime THEN count ← count + 1
PRINT count
```

**Ek galat mod: flag ek hi baar set karna.** `isPrime = true` ko upar ek baar, `count = 0` ke paas likhne ka mann karta hai. Ye 2 aur 3 ke liye chalta hai. Phir 4 use false kar deta hai, aur use koi wapas set nahi karta. Har agla number prime nahi lagta, aur `10` ke liye program 2 chhapta hai. Jo flag ek item ka hai, use items wale loop ke andar reset karna hoga.

> **Note:** Yahan reset bahar wale loop ke andar par andar wale loop ke bahar hai. Poochho "ye flag kiska hai?" Jawab hai "abhi wale `x` ka", to wo wahan jaata hai jahan naya `x` shuru hota hai.

## Code likho

Submit karne se pehle ye check karo:

- Kya bahar wala loop 2 se shuru hokar `<=` ke saath `n` par khatam hota hai?
- Kya `isPrime = true` bahar wale loop ke andar, andar wale loop se pehle hai?
- Kya andar wala loop `d * d <= x` use karta hai, `<=` ke saath?
- Kya `break` `if` ke andar, flag false karne ke turant baad hai?
- Kya count andar wale loop ke baad update hota hai, uske andar nahi?
- Kya `10`, `1` aur `25` par 4, 0 aur 9 chhapta hai?

C me header ke bina `bool` nahi hota, isliye code `int` flag use karta hai, true ke liye 1 aur false ke liye 0.

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample `10` par code ka dry run karte hain.

[[visual:primes-count-dry-run]]

| x | Try kiye d | Divisor mila? | count |
|---|---|---|---|
| 2 | koi nahi | nahi | 1 |
| 3 | koi nahi | nahi | 2 |
| 4 | 2 | haan, 2 | 2 |
| 5 | 2 | nahi | 3 |
| 6 | 2 | haan, 2 | 3 |
| 7 | 2 | nahi | 4 |
| 8 | 2 | haan, 2 | 4 |
| 9 | 2, 3 | haan, 3 | 4 |
| 10 | 2 | haan, 2 | 4 |

Program `4` chhapta hai.

**Time complexity (samay) kya hai?** Bahar wala loop lagbhag `n` baar chalta hai. Andar wala loop zyada se zyada lagbhag √x baar chalta hai, to kul zyada se zyada lagbhag `n √n` hai, yaani O(n √n). `n = 30000` ke liye ye bound lagbhag 3.5 × 10^6 hai, aur asli ginti isse kam hai, kyunki zyada tar numbers jaldi break hote hain.

**Space complexity kya hai?** O(1): bas `n`, `x`, `d`, flag aur count.

**Dilchasp observations.**

- Numbers bade hone par primes kam milte hain: pehle 10 numbers me 4 prime hain, par pehle 30000 me sirf 3245.
- 2 aur 3 ko chhodkar, har prime 6 ke kisi multiple se 1 zyada ya 1 kam hota hai, jaise 5, 7, 11 aur 13.

**Aam galtiyan.**

- Flag ek baar, bahar wale loop se pehle, set karna.
- Bahar wala loop 1 se shuru karna, to 1 gin liya jaata hai.
- `d * d < x`, to 4, 9, 25 aur 49 jaise primes ke squares gin liye jaate hain.
- Count ko andar wale loop me badhana, har `d` par ek baar, har `x` par ek baar ki jagah.

> **Note:** Har loop ke dono sire test karo. Yahan iska matlab hai `n = 1` (koi round nahi), `n = 2` (pehla prime) aur aisa `n` jo square ho, jaise 25 ya 121.

**Related problems.** `prime-check-flag` akela andar wala test hai. `next-prime-after` wahi test ek search ke andar chalata hai jo pehle prime par rukti hai. `perfect-numbers-list` divisors jodne ke liye wahi bahar-aur-andar wali shakal use karta hai.

**Interview follow-up.** Primes ko khud, ek line me, kaise chhapoge? Jahan abhi count me 1 jodte ho, wahan `x` chhapo. Bahut bade `n` ke liye, jaise 10^7, aap sieve par jaoge, jo ek list me har prime ke multiples mark karta hai. Lists arrays chapter me aati hain.

**Har `x` ke liye flag reset karo, 2 se shuru karo, `d` ko `d * d <= x` tak test karo, aur `break` ko sirf andar wala loop chhodne do.**

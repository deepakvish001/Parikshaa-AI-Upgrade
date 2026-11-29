## Samasya

**Har number `n` ke liye gino ki 1 se `n` tak kitne numbers `x` ke liye `gcdOf(x, n) = 1` hai. Ise ek function `countCoprime(n)` ki tarah likho. Number `n` `10^10` tak jaata hai.**

```text
Input          Output
4              4
12             6
7              1
1              12
36
```

`12` ke friends `1`, `5`, `7` aur `11` hain, isliye jawab `4` hai. `7` prime hai, isliye `1` se `6` tak sab uske friends hain. `1` ke liye sirf number `1` hai, aur `gcdOf(1, 1) = 1`. Aur `36` ke `12` friends hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan ek sawaal, "`n` kitna bada ho sakta hai?", sab kuch tay karta hai: chhote `n` ke liye ek seedha loop kaafi hai, aur `n = 10^10` ke liye hume ek naya idea chahiye.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **boards** milte hain, aur har board par ek number `n` hai.
- Har board ke liye hum **ek number print karte hain: ek ginti**. Friends khud print nahi karne, sirf ye ki kitne hain.
- Ek number `x` friend hai jab **`1 ≤ x ≤ n`** aur **`gcdOf(x, n) = 1`**. Range ke dono sire gine jaate hain: `x = 1` hamesha shaamil hai, aur `x = n` bhi shaamil hai (wo friend sirf tab hai jab `n = 1`).
- Samasya **ek function `countCoprime(n)`** maangti hai jo ginti lautaye. Main program sirf padhta, call karta aur print karta hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
long long countCoprime(long long n) {
    // return how many x in 1..n have gcdOf(x, n) == 1
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (ek bada number), bahar kya aata hai (ek ginti), aur ye ki ginti kabhi `n` se badi nahi ho sakti.

### n ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Haan**. Tab jawab 1 hai.
- Kya `n` prime ho sakta hai? **Haan**. Tab 1 se `n − 1` tak har `x` friend hai.
- Kya `n` me ek hi prime kai baar ho sakta hai, jaise `1024 = 2^10`? **Haan**.
- `n` kitna bada ho sakta hai? **`10^10` tak.** Ye 32-bit `int` me nahi aata (seema lagbhag `2.1 · 10^9` hai), isliye C++ me `long long` aur Java me `long` chahiye.
- Kitne boards? **Zyada se zyada 5.**

> **Note:** "Kya `n` `int` me aata hai?" ye sawaal har baar poochho jab seema `2 · 10^9` se badi ho. Yahan to `n` ko `int` me padhna hi program tod deta hai, koi logic chalne se pehle.

### Output ke baare me sawaal

- Kya jawab 0 ho sakta hai? **Nahi**. `x = 1` har `n` ka friend hai.
- Jawab kitna bada ho sakta hai? **`n − 1` tak**, `10^10` ke paas ke prime `n` ke liye. To jawab ko bhi 64 bits chahiye.
- Kya jawab hamesha `n` se chhota hai? **Haan, `n ≥ 2` ke liye**, kyunki `gcdOf(n, n) = n`, jo 1 nahi hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain. Friends ko haath se likhna dheema hai, par isse patterns dikhte hain.

```text
12  ->  friends 1 5 7 11          ->  4
```

**Kyun ye example?** Ye itna chhota hai ki haath se jaancha ja sake, aur `12 = 2 · 2 · 3` me ek prime do baar aata hai. Wahi dohraav ek aam galti ki jagah hai.

```text
7   ->  friends 1 2 3 4 5 6       ->  6
```

**Kyun ye example?** Prime ka 1 aur khud ke alawa koi divisor nahi hota, isliye har chhota number friend hai. Ye ye bhi jaanchta hai ki code `n` ke square root se bade prime factor ko sambhaalta hai.

```text
1   ->  friends 1                 ->  1
```

**Kyun ye example?** Ye sabse chhota input hai aur akela case hai jahan `x = n` friend hai. Jo program kehta hai "primes ke liye jawab `n − 1` hai aur baaki ke liye kam", use bhi ye sahi karna hoga.

```text
36  ->  friends 1 5 7 11 13 17 19 23 25 29 31 35  ->  12
```

**Kyun ye example?** `36 = 2 · 2 · 3 · 3` me wahi do primes hain jo `12` me, aur jawab theek teen guna hai. Ye ek mazboot ishaara hai: **jawab is par nirbhar hai ki kaunse primes `n` ko divide karte hain, is par nahi ki kitni baar.**

Haath se chalane ke liye hum `12` lenge. Ye chhota hai, isme ek dohraaya hua prime hai, aur do alag primes hain.

Kuch observations:

- Ek number `x`, `n` ka friend **nahi** hai theek tab jab `x` aur `n` koi prime share karein. `12` ke liye, jo friends nahi hain wo 2 ya 3 ke multiples hain.
- Jawab zyada se zyada `n` hai, aur theek tab `n − 1` hai jab `n` prime ho.
- `12` aur `36` ke primes same hain, aur `4 / 12 = 12 / 36`. To friends ka hissa sirf primes par nirbhar hai.

### Brute force

Definition hume seedha plan deti hai: 1 se `n` tak har `x` try karo, aur jinka `n` ke saath gcd 1 hai unhe gino. `gcdOf` hamare paas lesson se pehle se hai.

```python
def gcd_of(a, b):
    while b != 0:
        a, b = b, a % b
    return a


def count_coprime(n):
    count = 0
    for x in range(1, n + 1):
        if gcd_of(x, n) == 1:
            count += 1
    return count
```

Chalo ise `12` par chalate hain, `x = 1` se shuru karke:

- `gcd_of(1, 12) = 1`, ek friend. Ginti 1 hai.
- `gcd_of(2, 12) = 2`, `gcd_of(3, 12) = 3`, `gcd_of(4, 12) = 4`: friends nahi.
- `gcd_of(5, 12) = 1`, ek friend. Ginti 2 hai.
- `gcd_of(6, 12) = 6`: friend nahi. `gcd_of(7, 12) = 1`: friend. Ginti 3 hai.
- `8`, `9` aur `10`, `12` ke saath 2 ya 3 share karte hain. `gcd_of(11, 12) = 1`: ginti 4 hai.
- `gcd_of(12, 12) = 12`: friend nahi. Jawab **4** hai.

Ye sahi hai. Har `gcd_of` call lagbhag `log n` steps leti hai, to ek board `O(n log n)` ka hai. `n = 10^10` ke liye ye das arab calls hain. C++ bhi ek second me sirf lagbhag `10^8` se `10^9` simple steps karta hai, isliye ye bahut dheema hai.

Chalo complexity ke dabbon me sochte hain. `O(n)` se behtar kya ho sakta hai?

- `O(√n)` ka matlab hum sirf `10^5` tak ke numbers dekhenge. Lesson me aisa ek loop tha: divisor-pair loop aur `isPrime`, dono `i * i <= n` ke saath.
- `O(log n)` ya `O(1)` ke liye koi formula chahiye jo hume abhi nahi pata.

To `O(√n)` wala dabba nishaana hai. Par `√n` tak ka loop har `x` ko nahi dekh sakta. Hume **bina list banaye ginne** ka tareeka chahiye.

> **Note:** Bahut jaldi tay mat karo ki kaunsa idea chalega. Pehle dabbe likh lo. Dabba kehta hai "har `x` ko dekhe bina gino", aur ye batata hai ki kis tarah ka idea dhoondhna hai.

### Better

Chalo `12` ko alag tareeke se ginte hain: "kaun friend hai?" nahi, balki "kaun friend **nahi** hai, aur aise kitne hain?".

Saare 12 numbers se shuru karo. Prime 2, `12` ko divide karta hai, isliye har even number bahar. Aadhe numbers even hain, to **`12 / 2 · 1 = 6`** bachte hain: `1, 3, 5, 7, 9, 11`.

Ab prime 3. In 6 odd numbers me har teesra 3 ka multiple hai (`3` aur `9`). To **`6 / 3 · 2 = 4`** bachte hain: `1, 5, 7, 11`. Yahi hamara jawab hai.

"Har teesra" kyun? Odd numbers `1, 3, 5, 7, 9, 11` ko 3 se divide karne par remainders `1, 0, 2, 1, 0, 2` aate hain: pattern dohraata hai, aur har teen me se ek jagah 0 hai. Ye isliye chalta hai kyunki 2 aur 3 **alag primes** hain, to even numbers hataane se 3 ke multiples ka failaav nahi badalta.

To hume ek niyam milta hai. `result = n` se shuru karo. `n` ko divide karne wale har **alag** prime `p` ke liye, bache hue numbers ka `1 / p` hissa `p` ke multiples hain, aur baaki ko hum rakhte hain:

```text
result = result / p * (p - 1)
```

Chalo baaki examples par jaanchte hain. `36` ke primes 2 aur 3 hain: `36 / 2 · 1 = 18`, phir `18 / 3 · 2 = 12`. `7` ka akela prime 7 hai: `7 / 7 · 6 = 6`. `1` ka koi prime hi nahi, to result `1` hi rehta hai. Chaaron mel khaate hain.

> **Note:** `result / p * (p - 1)` likho, yaani **pehle** divide karo. Us waqt `p` hamesha `result` ko poora divide karta hai, isliye division kuch nahi khota. Agar pehle multiply karoge, to `result * (p - 1)` lagbhag `10^10 · 10^10 = 10^20` tak ja sakta hai, jo `long long` ko bhi overflow kar deta hai.

Ek galat raasta jo dekhna chahiye: kai log pehle aisa version likhte hain jo niyam ko **har baar** lagata hai jab `p`, `n` ko divide kare. `12 = 2 · 2 · 3` ke liye ye 2 ko do baar use karta hai: `12 / 2 · 1 = 6`, phir `6 / 2 · 1 = 3`, phir `3 / 3 · 2 = 2`. **Lekin jawab 4 hai!** Doosra 2 un numbers ko hataata hai jo pehle hi hat chuke the. **Seekh: niyam is baare me hai ki kaunse primes `n` ko divide karte hain, isliye har alag prime theek ek baar use hota hai, chahe wo kitni bhi baar aaye.**

Ab hume `n` ke alag primes chahiye. Sabse seedha tareeka hai 2 se `n` tak har `p` try karna, aur `p` ko use karna jab wo `n` ko divide kare aur `isPrime(p)` true ho. Ye sahi hai, aur isne saari `gcd` calls hata di hain. Par loop ab bhi `n` tak jaata hai, jo worst case me `10^10` steps hai. **Behtar, par kaafi nahi.**

### Optimal

Hume `n` ke alag primes lagbhag `√n` steps me chahiye. Idea ye hai, wahi jo lesson factorize karne ke liye use karta hai: **primes milte hi unhe divide karke hata do**.

Ek copy rakho `m = n`. `p = 2, 3, 4, ...` try karo. Jab `p`, `m` ko divide kare, niyam me `p` ko ek baar use karo, phir `p` ki **har** copy `m` se divide karke hata do. Phir agle `p` par jaao.

Do baatein isse kaam karwaati hain:

1. **Jo bhi `p`, `m` ko divide kare, wo prime hai.** Jab tak hum `p` tak pahunchte hain, har chhota prime `m` se hat chuka hota hai. Agar `p` prime na hota, jaise `p = 4`, to uska prime 2 bhi `m` ko divide karta, par saare 2 ja chuke hain. To `4` kabhi `m` ko divide nahi kar sakta.
2. **Hum `p * p > m` hone par ruk sakte hain.** Agar `m` me ab bhi do prime factors hain, to chhota wala zyada se zyada `√m` hai, aur hum use dhoondh lete. To jab `p * p > m`, jo `m` bacha hai wo ya to `1` hai ya **ek akela prime**.

Doosri baat se ek step milta hai jo bhoolna aasan hai: **loop ke baad, agar `m > 1`, to `m` ek aur prime hai**, aur use bhi niyam me use karna hoga.

Chalo ise `12` par chalate hain, `p = 2` se shuru karke:

- `m = 12`, `result = 12`.
- `p = 2`: `2 * 2 = 4 <= 12`, aur `12 % 2 = 0`. 2 use karo: `result = 12 / 2 · 1 = 6`. Saare 2 hatao: `m = 6`, phir `m = 3`.
- `p = 3`: `3 * 3 = 9 <= 3`? Nahi. Loop khatam.
- `m = 3 > 1`, to 3 bacha hua prime hai: `result = 6 / 3 · 2 = 4`. Hum **4** lautate hain.

Ab `14 = 2 · 7`:

- `p = 2`, `14` ko divide karta hai: `result = 14 / 2 · 1 = 7`, aur `m = 7`.
- `p = 3`: `9 <= 7`? Nahi. Loop `m = 7` ke saath khatam.
- `m = 7 > 1`: `result = 7 / 7 · 6 = 6`. Jawab **6** hai (`1, 3, 5, 9, 11, 13`).

Bache hue prime wale step ke bina, `14` `7` print karta, aur har prime `n` khud `n` print karta. **Seekh: jab loop square root par rukta hai, to poochho ki square root ke upar kya bach sakta hai.**

Aur `36`, jahan loop dono primes dhoondh leta hai:

- `p = 2`: `result = 36 / 2 · 1 = 18`, aur `m` banta hai `18, 9`.
- `p = 3`: `9 <= 9` true hai (yahan `=` zaroori hai), `9 % 3 = 0`: `result = 18 / 3 · 2 = 12`, aur `m` banta hai `3, 1`.
- `p = 4`: `16 <= 1`? Nahi. `m = 1`, to koi bacha hua prime nahi. Jawab **12** hai.

Ye kitna tez hai? `10^10` ke paas ke prime `n` ke liye kuch bhi divide nahi karta, `m` `n` hi rehta hai, aur `p` `√n ≈ 10^5` tak jaata hai. Yahi worst case hai: ek board ke `10^5` steps, paanch boards ke `5 · 10^5`. Jab `n` me chhote primes hon, to `m` jaldi chhota hota hai aur loop aur bhi jaldi khatam hota hai.

Chalo recap karte hain ki kya mila:

1. `result = n`, aur niyam `result = result / p * (p - 1)` har **alag** prime par ek baar lagta hai.
2. Primes ek `p * p <= m` loop se aate hain jo har prime ko `m` se poori tarah divide karke hataata hai.
3. Loop ke baad, bacha hua `m > 1` ek aur prime hai.

```python
def count_coprime(n):
    result = n
    m = n
    p = 2
    while p * p <= m:
        if m % p == 0:
            while m % p == 0:
                m //= p
            result = result // p * (p - 1)
        p += 1
    if m > 1:
        result = result // m * (m - 1)
    return result
```

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya C++ aur Java me `n`, `m`, `p` aur `result` sab 64-bit hain? Haan, `long long` / `long`.
- Kya niyam har prime par ek baar, andar wale `while` ke bahar, lagta hai? Haan.
- Kya loop `p * p <= m` use karta hai, `<=` ke saath aur `m` ke saath, `n` nahi? Haan, isliye `36` me 3, `9 <= 9` par milta hai.
- Kya bacha hua `m > 1` loop ke baad sambhaala gaya? Haan.
- Kya `n = 1` chalta hai? Loop nahi chalta, `m = 1` bacha hua prime nahi, aur hum 1 lautate hain.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: loop jo bhi prime use karta hai, har bacha hua prime, aur har jawab jo print hota hai.

[[visual:friendly-count-dry-run]]

### Time complexity kya hai?

Loop tab tak chalta hai jab tak `p * p <= m`, aur `m` kabhi badhta nahi, isliye ye zyada se zyada lagbhag `√n` baar chalta hai. Har prime ki copies hataane me kul milakar zyada se zyada `log n` steps aur lagte hain. To Time complexity har board ke liye `O(√n)` hai, `n = 10^10` ke liye zyada se zyada lagbhag `10^5` steps, aur kul `O(t · √n)`.

### Space complexity kya hai?

`O(1)` extra: chaar variables. Hum output ka text rakhte hain, jo `O(t)` characters hai.

### Dilchasp observations

- Brute force "kya `x` friend hai?" `n` baar poochhta hai. Optimal code ek bhi `x` ko nahi dekhta. Ye friends ko sirf primes se gin leta hai. **Bina list banaye ginna** maths problems ki sabse kaam ki chaalon me se ek hai.
- Jawab sirf `n` ke primes ke **set** par nirbhar hai: `12`, `36`, `144` aur `1296` sab apne numbers ka theek `1/3` rakhte hain.
- Loop wahi hai jo sabse bada prime factor dhoondhta hai ya prime jaanchta hai. Ise ek baar seekho, aur ye teen kaam karta hai.
- Chalte-chalte `m` ko divide karne se chhote primes wale numbers ke liye loop jaldi rukta hai. `2^33 = 8589934592` me sirf ek kaam ka step lagta hai.
- Is ginti ka ek mashhoor naam hai, **Euler's totient**, jise `φ(n)` likhte hain. Ye tumhe modular arithmetic me phir milega.

> **Note:** Kisi idea ko pakka karne ka achha tareeka hai use zor se samjhaana. Abhi try karo: "`n` se shuru karo; har alag prime bache hue ka `(p − 1) / p` rakhta hai." Agar ek saans me keh sako, to contest me ise phir dhoondh loge.

### Aam galtiyan

- Prime ko har copy par use karna. `12` par 4 ki jagah 2 aata hai.
- Loop ke baad bacha hua prime bhool jaana. `14` par 6 ki jagah 7 aata hai, aur har prime `n` par `n`.
- Divide se pehle multiply karna. `result * (p - 1)` overflow ho sakta hai; `result / p * (p - 1)` nahi.
- `n` ya `result` ke liye `int` lena. `10^10` usme nahi aata.
- `p * p <= m` ki jagah `p * p <= n` likhna. Ye phir bhi sahi hai, par kabhi jaldi nahi rukta: `2^33` ek ki jagah lagbhag 92,682 steps chalega.

### Edge cases jo hamare tests jaanchte hain

`n = 1`, `2` aur `4`; ek prime ki powers (`8`, `81`, `1024`, `3125`, `2401`, `2^33`); primes ke squares (`49`, `9409`, `9998200081 = 99991 · 99991`); do guna ek bada prime (`14`, `99982`, `9999999874`); `10^10` se neeche ke sabse bade prime `9999999967` tak ke primes; guna `99991 · 100003`, jahan loop sabse lamba chalta hai; `6469693230 = 2 · 3 · 5 · ... · 29`; aur `n = 10^10`, jiske jawab `4000000000` ko 64 bits chahiye.

### Interview follow-ups

- "1 se `n` tak wo `x` gino jinke liye `gcdOf(x, n) = d`." `x = d · y` likho. Tab `gcdOf(y, n / d) = 1`, to jawab `countCoprime(n / d)` hai jab `d`, `n` ko divide kare, warna 0.
- "Wo pairs `i < j ≤ n` gino jo coprime hain." Bada number `j` fix karo; uske partners `countCoprime(j)` ginta hai. Yahi agla problem hai.
- "Agar `10^5` boards hote to?" Tab `10^5 · 10^5` bahut dheema hai, aur tum pehle sieve (aage ka chapter) se `10^5` tak ke saare primes nikaaloge aur sirf unhe try karoge.

**Reflection naye idea ko purane se jodta hai: jo square-root loop tumne primes jaanchne ke liye use kiya, wahi ab `n` ka har prime dhoondhta hai, aur ek chhota niyam un primes ko ginti me badal deta hai.**

## Samasya

**Ek student pass number `n` maangti hai. Wo sabse chhota prime number print karo jo `n` ke barabar ya usse bada ho, aur iske liye function `nextPrime` ke andar function `isPrime` ka use karo.**

```text
Input          Output
3              2
1              17
14             29
29
```

`1` prime nahi hai, aur uske baad pehla prime `2` hai. `14` se hum `14`, `15` aur `16` ke aage chalte hain, jo prime nahi hain, aur `17` par rukte hain. `29` pehle se prime hai, isliye student ko `29` hi milta hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan do chhote sawaal ("Kya `n` khud chalega?" aur "Kya 1 prime hai?") tay karte hain ki code sahi hai ya galat.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **students** milte hain, aur har ek ek number `n` deti hai.
- Har student ke liye hum **ek number print karte hain: ek prime**.
- Prime **`n` ke barabar ya usse bada** hona chahiye. "Ya barabar" shabd zaroori hain: agar `n` prime hai, to jawab `n` hi hai.
- Aise saare primes me se hume **sabse chhota** chahiye.
- Samasya **do functions** maangti hai. `isPrime` ek number ke baare me haan-ya-nahi wala sawaal ka jawab deta hai. `nextPrime` usse search karne me use karta hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
bool isPrime(long long n) {
    // return true if n is prime, false otherwise
}

long long nextPrime(long long n) {
    // return the smallest prime >= n, using isPrime
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai, bahar kya aata hai, aur kaun kise bulata hai. Sirf isi se ek mushkil sawaal do aasan sawaalon me bant jaata hai.

### n ke baare me sawaal

- Kya `n` 0 ho sakta hai? **Haan**. Sabse chhota `n` 0 hai.
- Kya `n` 1 ho sakta hai? **Haan**. Aur 1 prime **nahi** hai, isliye 1 ka jawab 2 hai.
- Kya `n` prime ho sakta hai? **Haan**, aur tab jawab `n` hai.
- `n` kitna bada ho sakta hai? **10^9 tak.**
- Kitne students? **Zyada se zyada 10.**
- Kya numbers sorted hain? **Nahi**. Har student ko alag se sambhala jaata hai, isliye kram maayne nahi rakhta.
- Kya do students same number maang sakti hain? **Haan**, aur tab dono ko same jawab milta hai. Kahani do passes ko ek number share karne se nahi rokti.

> **Note:** "Kya 1 prime hai?" school ka sawaal lagta hai, par ye asli jaal hai. Prime ke **theek do** divisors hote hain: 1 aur wo khud. Number 1 ka sirf ek divisor hai, isliye wo prime nahi. 0 bhi prime nahi hai.

### Output ke baare me sawaal

- Kya jawab `n` se bada ho sakta hai? **Haan**, jab `n` prime nahi hai.
- Kya jawab `10^9` se bada ho sakta hai? **Haan**. `n = 1000000000` ka jawab `1000000007` hai. Ye abhi bhi 32-bit `int` me aa jaata hai (seema lagbhag `2.1 · 10^9` hai), par hum `long long` / `long` lete hain taaki iske baare me sochna hi na pade.
- Kya jawab hamesha milta hai? **Haan**. Primes anant hain, isliye kisi bhi `n` se upar chalne par ek prime zaroor milta hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
14   ->  17
```

**Kyun ye example?** Ye normal case hai. `n` prime nahi hai, aur hume kuch kadam chalna padta hai: `14 = 2 · 7`, `15 = 3 · 5`, `16 = 2 · 8`, aur phir `17` prime hai.

```text
29   ->  29
```

**Kyun ye example?** Yahan `n` pehle se prime hai. Ye jaanchta hai ki search `n` **par** shuru ho, uske baad nahi. Jo program `n + 1` se shuru hota hai, wo yahan `31` print karega.

```text
1    ->  2
0    ->  2
```

**Kyun ye example?** Ye sabse chhote inputs hain. Ye jaanchte hain ki `isPrime` 0 aur 1 ke liye nahi kahe. Laaparwah `isPrime` dono ke liye haan kehta hai, kyunki uska loop kabhi chalta hi nahi.

```text
90   ->  97
```

**Kyun ye example?** `91` prime jaisa dikhta hai par `7 · 13` hai. Ye jaanchta hai ki `isPrime` sach me divisors test kare, aakhri digit dekh kar andaaza na lagaye. `97` tak pahunchne se pehle hum `90, 91, ..., 96` (saat numbers jo prime nahi) par chalte hain.

Haath se chalane ke liye hum pehla sample (`1`, `14`, `29`) lenge: isme "prime nahi" wala case, "kuch kadam chalo" wala case aur "pehle se prime" wala case, teeno hain.

Kuch observations:

- Jawab hamesha `n` ya thoda bada hota hai. `n` se neeche dekhne ki zaroorat kabhi nahi.
- Search ek seedhi upar ki chaal hai: `n`, `n + 1`, `n + 2`, ... Jo pehla prime milta hai wahi sabse chhota hai, isliye wahin ruk sakte hain.
- Saara mushkil kaam `isPrime` ke andar hai. `nextPrime` sirf usse sawaal poochhta hai.

### Brute force

Chalo `isPrime` waise likhte hain jaise definition kehti hai. Prime ka 2 se `n − 1` ke beech koi divisor nahi hota, to hum sab try karte hain:

```python
def is_prime(n):
    if n < 2:
        return False
    for i in range(2, n):
        if n % i == 0:
            return False
    return True


def next_prime(n):
    candidate = n
    while not is_prime(candidate):
        candidate += 1
    return candidate
```

Chalo `next_prime(14)` ko haath se chalate hain, pehli call se shuru karke:

- `is_prime(14)`: `14 % 2 = 0`, to nahi. `candidate` `15` ban jaata hai.
- `is_prime(15)`: `15 % 2 = 1`, `15 % 3 = 0`, to nahi. `candidate` `16` ban jaata hai.
- `is_prime(16)`: `16 % 2 = 0`, to nahi. `candidate` `17` ban jaata hai.
- `is_prime(17)`: hum `i = 2, 3, ..., 16` try karte hain. Koi bhi 17 ko divide nahi karta, to haan. Hum `17` lautate hain.

Ye sahi hai. Par sabse bade input ki socho. `n = 999999937` ke liye, jo prime hai, loop 2 se 999999936 tak har `i` try karta hai: **ek number ke liye lagbhag 10^9 steps**. Aise das students matlab 10^10 steps. C++ bhi ek second me lagbhag 10^8 se 10^9 simple steps hi karta hai, to ye bahut dheema hai.

Dekho samay kahan jaata hai. Jo number prime **nahi** hai, uske liye loop aksar bahut jaldi ruk jaata hai (zyadatar numbers even hote hain, ya 3 ya 5 se divide hote hain). Mehnga case wo number hai jo prime **hai**: pakka karne ke liye sab try karna padta hai. To hume "haan, prime hai" kehne ka tez tareeka chahiye.

Chalo complexity ke dabbon me sochte hain. Brute `isPrime` har call me `O(n)` hai. Isse behtar kya ho sakta hai?

- `O(log n)` ke liye koi chalaak trick chahiye, aur is chapter me aisi koi nahi.
- `O(√n)` ka matlab hai ki hum sirf chhote divisors try karein. 10^9 ke liye ye lagbhag 31,623 tries hain: kaafi tez, das baar bhi.
- `O(1)` ke liye 10^9 tak ke saare primes ki taiyaar table chahiye, jo rakhne ke liye bahut badi hai.

To `O(√n)` wala dabba nishana hai. Ab sawaal ye ban jaata hai: **sirf chhote divisors kaafi kyun honge?**

> **Note:** Bahut jaldi tay mat karo ki kaunsa idea chalega. Dabbe likh lo, phir poochho ki har ek ko kya chahiye. Yahan `O(√n)` wala dabba ek saaf sawaal poochhta hai, aur lesson me uska jawab pehle se hai.

### Optimal

Lesson se key insight yahan hai: **divisors pairs me aate hain**. Agar `i`, `n` ko divide karta hai, to `n / i` bhi `n` ko divide karta hai. `n = 36` ke pairs hain `1 · 36`, `2 · 18`, `3 · 12`, `4 · 9` aur `6 · 6`.

Har pair me chhota number **zyada se zyada √n** hota hai. Kyun? Agar dono numbers √n se bade hote, to unka product `√n · √n = n` se bada hota. To agar `n` ka 1 aur `n` ke alawa koi divisor hai, to ek aisa divisor zaroor hai jo √n se bada nahi. Agar hum √n tak har `i` try karein aur koi `n` ko divide na kare, to koi bada number bhi divide nahi kar sakta.

Chalo ise ek baar equation me likhte hain, kyunki dekhne se madad milti hai: agar `n = a · b` aur `a ≤ b`, to `a · a ≤ a · b = n`, to `a ≤ √n`. Har pair ka chhota saathi `2 ≤ a ≤ √n` ki range me rehta hai. Bas isi range me dhoondhna hai.

Hamare examples se `n = 91` dekho. Iske pairs hain `1 · 91` aur `7 · 13`. Chhota saathi `7`, √91 (lagbhag 9.5) se neeche hai, to 9 par rukne wala loop bhi use dhoondh leta hai. Aur `97` jaise prime ke liye (√97 lagbhag 9.8 hai), `2` se `9` tak try karke kuch na milna, iska poora saboot hai ki `97` prime hai.

To hum sirf loop ki shart badalte hain: `i` ko **tab tak try karo jab tak `i * i <= n`**.

```python
def is_prime(n):
    if n < 2:
        return False
    i = 2
    while i * i <= n:
        if n % i == 0:
            return False
        i += 1
    return True
```

10^9 ke paas `n` ke liye √n lagbhag 31,623 hai. Ye brute force se lagbhag 30,000 guna kam kaam hai.

> **Note:** `i * i <= n` likho, `i <= sqrt(n)` nahi. `sqrt` decimal numbers ke saath kaam karta hai, aur bade `n` par uski rounding ek se chook sakti hai. `i * i <= n` sirf poore numbers use karta hai, isliye hamesha sahi hai. `i` ko `long long` (C++) ya `long` (Java) me rakho, taaki `i * i` kabhi overflow na ho.

Chalo naye `is_prime(17)` ko haath se chalate hain. `i = 2`: `4 <= 17`, `17 % 2 = 1`. `i = 3`: `9 <= 17`, `17 % 3 = 2`. `i = 4`: `16 <= 17`, `17 % 4 = 1`. `i = 5`: `25 <= 17` false hai, to loop khatam aur hum true lautate hain. 15 ki jagah sirf **3 tries**.

Ab ek prime ka square jaancho, kyunki shart sabse zyada wahin maayne rakhti hai. `is_prime(49)`: `i = 2` (4 ≤ 49, remainder 1), aur aise hi `i = 7` tak: `49 <= 49` true hai, aur `49 % 7 = 0`, to hum false lautate hain. Agar humne `i * i < n` (strict) likha hota, to loop `i = 7` se pehle ruk jaata aur 49 ko prime keh deta. **Seekh: `<=` ka `=` hi 49, 961 aur 999002449 jaise primes ke squares ko pakadta hai.**

Ek galat raasta jo dekhna chahiye: pehli koshish me log aksar `nextPrime` aise likhte hain: "`n + 1` se shuru karo aur prime milne tak upar chalo". Ye natural lagta hai, kyunki "next" ka matlab "baad me" lagta hai. `n = 29` par ye `31` lautata hai. Par statement kehti hai "barabar **ya** bada". **Seekh: statement ki tulna shabd-dar-shabd padho. "Kam se kam `n`" ka matlab search `n` se shuru hoti hai.**

`nextPrime` `isPrime` ko kitni baar bulata hai? Ye is par nirbhar hai ki primes kitni doori par hain. Numbers bade hone par primes kam milte hain, par dheere-dheere. 10^9 se neeche lagaatar do primes ke beech sabse bada gap 300 se kam hai (sabse lambe gaps me se ek `436273009` ke theek baad shuru hota hai; agla prime `436273291` hai). 10^9 ke paas average gap sirf lagbhag 21 hai. To har student ke liye hum `isPrime` ko zyada se zyada kuch sau baar bulate hain, aur unme se zyadatar calls ek-do tries me ruk jaati hain kyunki number even hai ya 3 se divide hota hai.

Chalo sabse bhaari student par ek number lagaate hain. `n = 436273010` lo, us lambe gap ki bilkul shuruaat par. `nextPrime` 282 numbers ke baare me poochhta hai. Jo 281 prime nahi hain, wo har ek apne sabse chhote divisor par ruk jaate hain; lagbhag sabke liye wo 2, 3, 5 ya 7 hai, aur sabse mushkil wala bhi (uska sabse chhota divisor 17467 hai) lagbhag 17,500 tries me ruk jaata hai. Sirf aakhri call, prime `436273291` par, poora loop chalati hai, lagbhag 20,900 tries (`436273291` ka square root). Jodne par ye sabse bhaari student lagbhag 142,000 steps leti hai. Aisi das students lagbhag 1.4 million: phir bhi ek second se kaafi kam, Python me bhi.

Chalo jo mila uska recap karte hain:

1. `isPrime` `n < 2` par false lautata hai.
2. Wo divisors sirf tab tak try karta hai jab tak `i * i <= n`, zyada se zyada lagbhag 31,623 tries.
3. `nextPrime` `n` **par** shuru karke upar chalta hai, aur `isPrime` ko haan milne tak bulata hai.

```python
def next_prime(n):
    candidate = n
    while True:
        found = is_prime(candidate)
        if found:
            return candidate
        candidate += 1
```

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `isPrime` 0 aur 1 ke liye false lautata hai? Haan, pehli line `n < 2` check karti hai.
- Kya loop `i * i <= n` use karta hai, `<=` ke saath? Haan, isliye 49 `i = 7` par pakda jaata hai.
- Kya C++ aur Java me `i` 64-bit integer hai? Haan, `long long` / `long`.
- Kya `nextPrime` `n` se hi shuru hota hai? Haan, `candidate = n`.
- Kya `nextPrime` har raaste par value lautata hai? Wo loop ke andar lautata hai, aur loop hamesha khatam hota hai kyunki prime zaroor aata hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: `nextPrime` `isPrime` se jo bhi sawaal poochhta hai, aur jo jawab print hota hai.

[[visual:next-prime-dry-run]]

### Time complexity kya hai?

`isPrime(n)` ki ek call zyada se zyada lagbhag √n steps leti hai, to wo `O(√n)` hai. `nextPrime` har us number ke liye use ek baar bulata hai jis par wo chalta hai. Agar `g` try kiye gaye candidates ki ginti hai, to worst case me ek student `O(g · √n)` leti hai. Yahan `g` 300 se kam hai aur zyadatar composite candidates ek-do tries me ruk jaate hain, to asli kharcha aam taur par ek poore `isPrime` ke kareeb hai, lagbhag 31,623 steps, aur sabse lamba gap bhi sirf lagbhag 142,000 leta hai. `t ≤ 10` students ke liye Time complexity `O(t · g · √n)` hai aur program second ke ek chhote hisse me chalta hai.

### Space complexity kya hai?

`O(1)` extra: kuch variables. Hum output ka text rakhte hain, jo `O(t)` characters hai.

### Dilchasp observations

- Brute force aur optimal code me **ek line** ka farak hai: `i < n` ban gaya `i * i <= n`. Loop ki seema ke chhote badlaav ne 10^9 steps ko 31,623 bana diya.
- Composite number ko mana karna sasta hai; prime ko maanna mehnga. "Haan" wale case ko tez karna hi zaroori tha.
- Kaam ko `isPrime` aur `nextPrime` me todne se har hissa alag se test karna aasan hua. `nextPrime` ke bane bina bhi tum `isPrime(1)`, `isPrime(49)` aur `isPrime(97)` jaanch sakte ho.
- `n = 10^9` ka jawab 10^9 se bada hai. Hamesha poochho ki kya output input ki range se bahar ja sakta hai.
- Dono functions ke kaam bahut alag hain. `isPrime` ek **check** hai (haan ya nahi). `nextPrime` ek **search** hai (tab tak chalo jab tak check haan na kahe). Kai problems theek yahi jodi hain: ek check function, aur ek loop jo use bulata hai.

> **Note:** Pattern yaad rakhne ka achha tareeka hai, hal karne ke turant baad use apne shabdon me bolna. Abhi try karo: "Kisi property wala pehla number dhoondhna ho, to property ko function bana do, phir chalo aur poochho." Ek baar bolne se agle hafte use dobara dhoondhna bahut aasan ho jaata hai.

### Aam galtiyan

- Search `n + 1` se shuru karna. Jab bhi `n` pehle se prime ho, ye fail hota hai.
- `if (n < 2) return false` bhool jaana. Tab `isPrime(0)` aur `isPrime(1)` true kehte hain, kyunki loop chalta hi nahi, aur 0 aur 1 ke jawab 0 aur 1 aate hain.
- `i` ko `n − 1` tak chalana. Sahi hai par 10^9 ke paas primes ke liye bahut dheema.
- Strict `<` ke saath `i * i < n` likhna. Tab 49 jaise primes ke squares ko prime keh diya jaata hai.
- Bade limits ke saath C++ ya Java me `int i` lena. Yahan `i * i` lagbhag 10^9 se neeche rehta hai aur fit ho jaata hai, par agle problem me `n` 10^12 tak ho to ye overflow hoga.

### Edge cases jo hamare tests jaanchte hain

`n = 0`, `n = 1` aur `n = 2`; chhote primes aur chhote composites; primes ke squares (4, 9, 25, 49, 994009 = 997 · 997 aur 999002449 = 31607 · 31607); 10^9 ke paas chaar bade primes jo khud print hone chahiye; ek lambe prime gap ki shuruaat (`436273010`, jiska jawab `436273291` hai); aur `n = 10^9`, jiska jawab `1000000007` 10^9 se bada hai.

### Interview follow-ups

- "Agar 10 ki jagah 10^5 students hon to?" Tab 31,623 steps wali 10^5 poori `isPrime` calls lagbhag 3 · 10^9 steps hain: bahut dheema. Tab tum ek seema tak ke saare primes ek saath sieve se nikaaloge (aage ka chapter), ya `isPrime` ko tez karoge: pehle 2 aur 3 test karo, phir sirf `6k ± 1` jaise numbers.
- "Kya tum wo sabse bada prime dhoondh sakte ho jo zyada se zyada `n` ho?" Wahi idea, neeche chalte hue, aur `n < 2` ko sambhalna padega, jahan koi jawab nahi.
- "Aage hamesha primes kyun milte hain?" Kyunki primes anant hain. Chhota saboot: primes ki kisi bhi finite list ko guna karo aur 1 jodo; result ka ek prime factor aisa hoga jo list me nahi hai.

**Reflection naye idea ko purane se jodta hai: `isPrime` ki √n seema search ko tez banati hai, aur search khud wahi "jab tak kaam na bane tab tak chalo" wala loop hai jo tum pehle se jaante ho.**

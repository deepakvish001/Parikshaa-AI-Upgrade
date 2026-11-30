## Samasya

**Har token number `n` ke liye `n` ke sabse paas ka prime number print karo. Agar neeche wala ek prime aur upar wala ek prime barabar paas hon, to chhota wala print karo. Function `nearestPrime` ke andar function `isPrime` ka use karo.**

```text
Input          Output
3              2
1              3
4              13
13
```

`1` prime nahi hai, aur uske neeche sirf `0` hai, jo bhi prime nahi, isliye sabse paas ka prime `2` hai. `4`, `3` aur `5` dono se `1` door hai: tie, isliye chhota wala, `3`, jeetta hai. `13` pehle se prime hai, isliye visitor ko khud `13` milta hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Is problem me teen chhote niyam chhupe hain (tie, prime `n`, aur `n = 1`), aur har ek ek sawaal hai jo tumhe zor se poochhna chahiye.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **visitors** milte hain, aur har ek ke paas ek token number `n` hai.
- Har visitor ke liye hum **ek number print karte hain: ek prime**.
- Prime `n` ke **sabse paas** wala hona chahiye. Sabse paas matlab sabse chhoti doori `|p − n|`. Prime **`n` ke neeche ya `n` ke upar** ho sakta hai. Ye zaroori hai: jawab hamesha "agla prime" nahi hota.
- Agar do primes **barabar paas** hon, to hum **chhota** wala print karte hain.
- Agar `n` khud prime hai, to uski doori 0 hai, isliye jawab `n` hai.
- Samasya **do functions** maangti hai. `isPrime` ek number ke baare me haan ya nahi bataata hai. `nearestPrime` use search ke liye use karta hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
bool isPrime(long long n) {
    // return true if n is prime, false otherwise
}

long long nearestPrime(long long n) {
    // return the prime closest to n; on a tie the smaller one, using isPrime
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai, bahar kya aata hai, aur kaun kise bulata hai. Ek mushkil sawaal do aasan sawaal ban gaya.

### n ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Haan**. Aur 1 prime **nahi** hai. 1 ke neeche koi prime hai hi nahi, isliye jawab 2 hai.
- Kya `n` prime ho sakta hai? **Haan**. Tab jawab `n` hai.
- Kya `n` do primes ke theek beech me ho sakta hai? **Haan**, jaise `4`, `3` aur `5` ke beech. Tab chhota prime jeetta hai.
- `n` kitna bada ho sakta hai? **`10^9` tak.**
- Kitne visitors? **Zyada se zyada 20.**

> **Note:** "Kya 1 prime hai?" ek asli jaal hai, school ka sawaal nahi. Prime ke **theek do** divisors hote hain, 1 aur khud wo. Number 1 ka sirf ek divisor hai, isliye wo prime nahi. 0 bhi prime nahi hai. Laaparwah `isPrime` dono ke liye haan kehta hai, kyunki uska loop kabhi chalta hi nahi.

### Output ke baare me sawaal

- Kya jawab `n` se chhota ho sakta hai? **Haan**, jaise `8 → 7`.
- Kya jawab `n` se bada ho sakta hai? **Haan**, jaise `28 → 29`.
- Kya jawab `10^9` se bada ho sakta hai? **Haan**. `n = 1000000000` ke liye sabse paas ka prime `1000000007` hai (7 door), `999999937` nahi (63 door). Ye ab bhi 32-bit `int` me aata hai, par hum `long long` / `long` lete hain taaki iske baare me sochna hi na pade.
- Kya hamesha jawab hota hai? **Haan**. Primes anant hain, isliye `n` ke upar ek prime hamesha hota hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
28  ->  29
```

**Kyun ye example?** Ye normal case hai: `n` prime nahi hai, aur sabse paas ka prime theek uske upar hai. `29` 1 door hai, jabki neeche wala prime, `23`, 5 door hai.

```text
8   ->  7
```

**Kyun ye example?** Yahan sabse paas ka prime `n` ke **neeche** hai: `7` 1 door hai, aur upar wala prime, `11`, 3 door hai. Jo program sirf upar chalta hai wo `11` print karta hai.

```text
120 ->  113
```

**Kyun ye example?** `120` theek beech me hai: `113` 7 neeche hai aur `127` 7 upar, aur beech ka har number prime nahi hai. Ye tie ka niyam jaanchta hai, aur search ko dono taraf kuch kadam chalata hai.

```text
1   ->  2
13  ->  13
```

**Kyun ye example?** Ye do khaas cases hain. `1` ke neeche koi prime nahi, aur `13` ek prime hai jo khud print hona chahiye.

Haath se chalane ke liye hum pehla sample (`1`, `4`, `13`) lenge: isme "neeche kuch nahi" wala case hai, ek tie hai, aur ek prime `n` hai.

Kuch observations:

- Jawab `n` ke theek neeche wale prime aur theek upar wale prime ke beech ka ek prime hai. Usse door ka koi nahi jeet sakta.
- Sabse paas matlab sabse chhoti doori. To agar hum numbers ko **doori ke kram me** dekhein (`n`, phir `n − 1` aur `n + 1`, phir `n − 2` aur `n + 2`, ...), to jo pehla prime mile wahi jawab hai.
- Saara mushkil kaam `isPrime` ke andar hai. `nearestPrime` bas usse sawaal poochhta hai.

### Brute force

Sabse seedha idea: **har** wo number dekho jo jawab ho sakta hai, aur sabse achha rakho. Kaunse numbers jawab ho sakte hain? Prime `2` hamesha `|n − 2|` door hai, to koi behtar prime usse paas hona chahiye, yaani wo zyada se zyada `2n` hai. To hum 2 se `2n` tak har number jaanchte hain:

```python
def nearest_prime(n):
    best = None
    for p in range(2, 2 * n + 3):
        if is_prime(p):
            if best is None or abs(p - n) < abs(best - n):
                best = p
    return best
```

Hum upar ki taraf chalte hain, aur `best` sirf tab badalte hain jab naya prime **strictly** zyada paas ho. To tie par pehle wala prime, jo chhota hai, bana rehta hai. Isse tie ka niyam muft me mil jaata hai.

Chalo ise `n = 4` par chalate hain, `p = 2` se shuru karke:

- `p = 2`: prime, doori 2. `best = 2`.
- `p = 3`: prime, doori 1. Zyada paas, to `best = 3`.
- `p = 4`: prime nahi.
- `p = 5`: prime, doori 1. Strictly zyada paas nahi, to `best` `3` hi rehta hai.
- `p = 6` se `10`: `7` prime hai par doori 3. Jawab **3** hai.

Ye sahi hai. Par `n = 10^9` ke liye ye do arab numbers jaanchta hai, aur unme har prime `√p` tak steps leta hai. Ye bahut zyada dheema hai.

Barbaadi saaf hai: jawab hamesha `n` ke paas hota hai, par ye code door-door ke numbers dekhta hai. Hume aisa search chahiye jo **`n` se shuru ho aur jaldi ruke**.

### Better

Bus pass wale problem ne hume ek search sikhaya tha: `n` se shuru karo aur upar chalo jab tak `isPrime` haan na kahe. Wahi kaam neeche ki taraf bhi kar sakte hain. To:

1. `up` = `n` par ya usse upar pehla prime, `n, n + 1, n + 2, ...` chalte hue.
2. `down` = `n` par ya usse neeche pehla prime, `n, n − 1, n − 2, ...` chalte hue, agar koi ho.
3. `n − down` aur `up − n` ki tulna karo, aur jo paas ho wo lo; tie par `down` lo.

Ye tez hai, kyunki primes paas-paas hote hain. Par isme do kamzoriyan hain. `n = 1` ke liye neeche ki walk kuch nahi paati, isliye ek khaas case chahiye. Aur ye hamesha **dono** walks poori karta hai, tab bhi jab ek taraf bahut paas ho: `n = 1000` ke liye jawab `997` 3 neeche hai, phir bhi upar ki walk `1009` tak jaati hai.

Ek galat raasta jo dekhna chahiye: kai log step 1 ke baad hi ruk jaate hain. "Nearest prime" sunne me "next prime" jaisa lagta hai, to wo sirf upar chalte hain. `n = 8` ke liye ye `11` print karta hai, **lekin `7` zyada paas hai!** **Seekh: sawaal shabd-dar-shabd padho. "Sabse paas" ki do dishaayein hain, "agla" ki ek.**

> **Note:** Jab koi purana solution dobara use karo, to jaancho ki naya problem **wahi** sawaal poochh raha hai. Bus pass ka code achhi shuruaat hai, par wo "kam se kam `n` wala sabse chhota prime" ka jawab deta hai, jo alag sawaal hai.

### Optimal

Chalo dooriyon wala observation use karte hain. Numbers ko `n` se doori ke kram me dekho, aur pehle prime par ruk jaao:

- doori 0: `n`
- doori 1: `n − 1`, phir `n + 1`
- doori 2: `n − 2`, phir `n + 2`
- aur aise hi aage.

Jo pehla prime milta hai uski doori sabse chhoti hai, isliye wahi jawab hai. Aur kyunki har doori par hum **pehle neeche** dekhte hain, tie `n + d` se pehle `n − d` par milta hai, isliye chhota prime jeetta hai. **Do checks ka kram hi tie ka niyam hai.**

`n = 1` ka kya? Doori 1 par hum `0` jaanchte hain, aur `isPrime(0)` nahi kehta hai kyunki `0 < 2`. Phir hum `2` jaanchte hain, jo prime hai. To `n = 1` ke liye koi khaas case nahi chahiye, bas `isPrime` ko 2 se neeche ke har number ke liye nahi kehna chahiye.

```python
def nearest_prime(n):
    found = is_prime(n)
    if found:
        return n
    d = 1
    while True:
        below = is_prime(n - d)
        if below:
            return n - d
        above = is_prime(n + d)
        if above:
            return n + d
        d += 1
```

Chalo ise pehle sample par chalate hain, pehle visitor se shuru karke:

- `n = 1`: `isPrime(1)` nahi. `d = 1`: `isPrime(0)` nahi, `isPrime(2)` haan. **2** lautao.
- `n = 4`: `isPrime(4)` nahi. `d = 1`: `isPrime(3)` haan. **3** lautao. Hum `5` ko dekhte tak nahi.
- `n = 13`: `isPrime(13)` haan. Turant **13** lautao.

Aur tie `n = 120`: doori 1 se 6 tak `119 = 7 · 17`, `121 = 11 · 11`, `118`, `122`, `117`, `123`, `116`, `124`, `115`, `125`, `114` aur `126` milte hain, inme koi prime nahi. `d = 7` par hum pehle `113` jaanchte hain, aur wo prime hai. **113** lautao, `127` ko kabhi test kiye bina.

Ek aur galat raasta: agar hum do checks ki jagah badal dein aur **pehle upar** dekhein, to jo jawab tie nahi hain wo sab wahi rehte hain, isliye code kai tests pass kar leta hai. Par `n = 4` `5` lautata hai, aur `n = 120` `127`. **Seekh: jab problem me tie ka niyam ho, to code ki wo line dhoondho jo tie tay karti hai, aur use aise example se test karo jo theek beech me ho.**

Ab `isPrime`. Ye lesson wala hai: `n < 2` par nahi, phir divisors `i` ko tab tak try karo jab tak `i * i <= n`. Divisors pairs me aate hain, aur har pair ka chhota sadasya zyada se zyada `√n` hai, isliye agar `√n` tak kuch bhi `n` ko divide nahi karta, to bada bhi kuch nahi karega. `10^9` ke paas `n` ke liye ye lagbhag 31,623 tries hain.

Ek aur chhote idea se ise aadha kar sakte hain. **Agar `n` even hai, to wo prime sirf tab hai jab wo 2 ho.** Agar `n` odd hai, to koi even number use divide nahi kar sakta, isliye hum sirf odd `i = 3, 5, 7, ...` try karte hain. Ye 31,623 ki jagah lagbhag 15,811 tries hain.

```python
def is_prime(n):
    if n < 2:
        return False
    if n % 2 == 0:
        return n == 2
    i = 3
    while i * i <= n:
        if n % i == 0:
            return False
        i += 2
    return True
```

> **Note:** `i <= sqrt(n)` nahi, `i * i <= n` likho. `sqrt` decimal numbers ke saath kaam karta hai aur bade `n` ke liye galat round kar sakta hai. Aur `=` rakho: `n = 49` ke liye divisor `7` sirf isliye milta hai kyunki `49 <= 49` true hai.

Search kitni door ja sakti hai? `10^9` ke neeche, lagaatar do primes kabhi 282 se zyada door nahi hote. Sabse lambe gaps me se ek `436273009` se `436273291` tak hai. Sabse mushkil visitor theek beech me, `436273150` par khada hai: dono primes 141 door hain (ek tie!), aur search 282 numbers jaanchti hai. Unme zyadatar turant ruk jaate hain, kyunki wo even hain ya 3 ya 5 se divide hote hain. Kul milakar ye visitor lagbhag 81,000 steps leta hai, aur aise bees visitors lagbhag 1.6 million. Ye ek second se kaafi kam hai, Python me bhi.

Chalo recap karte hain ki kya mila:

1. `isPrime` `n < 2` par nahi kehta hai, even numbers ko turant sambhaalta hai, aur odd divisors ko tab tak try karta hai jab tak `i * i <= n`.
2. `nearestPrime` `n` jaanchta hai, phir `d = 1, 2, ...` ke liye `n + d` se pehle `n − d` jaanchta hai.
3. Jo pehla prime mile wahi jawab hai: sabse paas wala, aur tie par chhota wala.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `isPrime` 0 aur 1 ke liye false lautata hai? Haan, pehla check `n < 2` hai.
- Kya `isPrime(2)` true lautata hai? Haan: `2 % 2 == 0`, aur `n == 2` true hai.
- Kya loop `i * i <= n` use karta hai, `<=` ke saath? Haan, isliye `49` aur `121` pakde jaate hain.
- Har doori par, kya `n − d` ko `n + d` se **pehle** jaancha jaata hai? Haan, isliye tie par chhota prime milta hai.
- Kya C++ aur Java me `n`, `d` aur `i` 64-bit hain? Haan, `long long` / `long`, isliye `n + d` aur `i * i` kabhi overflow nahi hote.
- Kya `nearestPrime` hamesha lautata hai? Haan: `n` ke upar ek prime hamesha hota hai, isliye loop hamesha khatam hota hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: `nearestPrime` `isPrime` se jo bhi sawaal poochhta hai, aur har jawab jo print hota hai.

[[visual:nearest-prime-dry-run]]

### Time complexity kya hai?

Ek `isPrime(n)` call zyada se zyada lagbhag `√n / 2` steps leti hai, isliye ye `O(√n)` hai. Agar `g`, `n` se jawab tak ki doori hai, to `nearestPrime` zyada se zyada `2g + 1` calls karta hai, isliye ek visitor worst case me `O(g · √n)` ka hai. Yahan `g` zyada se zyada 141 hai, aur zyadatar calls ek-do tries me ruk jaati hain, isliye saare visitors ki Time complexity `O(t · g · √n)` hai aur program second ke ek hisse me chal jaata hai.

### Space complexity kya hai?

`O(1)` extra: kuch variables. Hum output ka text rakhte hain, jo `O(t)` characters hai.

### Dilchasp observations

- Search ka **kram** ek saath do kaam karta hai: sabse paas ka prime pehle dhoondhta hai, aur tie bhi tay karta hai. Tie ke liye alag `if` ki zaroorat nahi padi.
- `n = 1` ko koi khaas case nahi chahiye tha. Kyunki `isPrime` 2 se neeche har cheez ke liye nahi kehta hai, search bas `0` se aage `2` tak chal jaati hai.
- Brute force, do walks wala idea aur bahar ki taraf search, teeno wahi `isPrime` use karte hain. Sirf sawaalon ka kram badla. Problem ko ek **check** aur ek **search** me todne ki yahi taakat hai.
- Composite number ko mana karna sasta hai; prime ko maanna mehenga. Even divisors chhodne se mehenge case ki keemat aadhi ho gayi.
- `10^9` ka jawab `10^9` se upar hai. Hamesha poochho ki kya output input ki range se bahar ja sakta hai.

> **Note:** Hal karne ke baad pattern ko apne shabdon me bolo: "`n` se bahar ki taraf search karo, aur jis taraf ko tie ka niyam pasand karta hai use pehle jaancho." Ek baar bolne se agli baar pehchaanna bahut aasan ho jaata hai, jaise "`k` ka sabse paas ka multiple" ya "sabse paas ka perfect square" me.

### Aam galtiyan

- Sirf upar search karna. `8` par `7` ki jagah `11` aata hai.
- Neeche se pehle upar jaanchna. `4` par `3` ki jagah `5` aata hai, aur `120` par `113` ki jagah `127`.
- `if (n < 2) return false` bhool jaana. Tab `isPrime(1)` true hai aur `n = 1` `1` print karta hai.
- `i * i < n` likhna. Tab `49` aur `121` jaise primes ke squares prime maan liye jaate hain.
- Pehle khud `n` jaanche bina `d` ko 1 se shuru karna. Tab prime `n` khud ki jagah apna padosi print karta hai.

### Edge cases jo hamare tests jaanchte hain

`n = 1` se `5`; wo numbers jo theek do primes ke beech hain (`4`, `6`, `9`, `12`, `15`, `18`, `120`, `1344`, `999999972`); primes ke squares (`25`, `49`, `121`, `169`); wo numbers jahan paas wala prime neeche hai aur jahan upar; `436273009` se `436273291` tak ke lambe gap ka beech, bees baar; aur `n = 10^9`, jiska jawab `1000000007`, `10^9` se bada hai.

### Interview follow-ups

- "Agar tie bade prime ke paas jaata to?" Do checks ki jagah badlo: pehle `n + d`, phir `n − d`.
- "Agar `n` khud nahi ginta, aur prize alag number hona chahiye to?" Search `d = 1` se shuru karo aur pehla check chhod do.
- "Agar `n ≤ 10^7` wale `10^5` visitors hote to?" Tab baar-baar `isPrime` bulana bahut dheema hai. Sieve (aage ka chapter) limit tak ke har prime ko ek baar mark karta hai, aur har visitor ki search kuch array lookups ban jaati hai.

**Reflection naye idea ko purane se jodta hai: `isPrime` wahi check hai jo pehle tha, aur search purana "jab tak kaam na kare tab tak chalo" wala loop hai, jo ab ek saath do dishaon me chalta hai.**

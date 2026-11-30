## Samasya

**Har `n` (`10^10` tak) ke liye gino ki 1 se `n` tak kitne numbers ke theek 3 divisors hain. Ise `isPrime` aur `countThreeDivisors` se likho.**

```text
Input          Output
3              0
1              3
30             4
50
```

`1` ka sirf ek divisor hai, isliye `n = 1` ki ginti 0 hai. 30 tak, theek teen divisors wale numbers 4, 9 aur 25 hain. 50 tak, number 49 bhi unme jud jaata hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan key sawaal hai "`n` kitna bada hai?". `n ≤ 10^4` ho to tum har number jaanch sakte ho. `n ≤ 10^10` ho to pehle ye samajhna padega ki **kaunse** numbers ke teen divisors hote hain.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **sawaal** milte hain, aur har ek me ek number `n` hai.
- Har sawaal ke liye hum **1 se `n` tak har number `x` dekhte hain, dono shaamil**.
- Hum un `x` ko ginte hain jinke **theek 3 divisors** hain. "Kam se kam 3" nahi, aur "1 aur `x` ke alawa 3 divisors" bhi nahi. Saare divisors ginte hain, 1 aur `x` khud bhi.
- `n` **`10^10`** tak ho sakta hai, jo ek-ek karke dekhne ke liye bahut zyada numbers hain.
- Samasya **do functions** maangti hai: `isPrime` aur `countThreeDivisors`, jo `isPrime` ka use kare. Ye khud ek hint hai: kisi tarah primes isme shaamil hain.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
bool isPrime(long long n) {
    // true if n is prime
}

long long countThreeDivisors(long long n) {
    // how many x in [1, n] have exactly 3 divisors, using isPrime
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki doosre function ko "teen divisors" ko primes ke ek sawaal me badalna hai.

### n ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Haan**. Akela number 1 hai, aur uska ek divisor hai, isliye jawab 0 hai.
- `n` kitna bada ho sakta hai? **`10^10` tak.** Ye `int` ki seema (lagbhag `2.1 · 10^9`) se bada hai, isliye `n` ko `long long` / `long` chahiye.
- Kitne sawaal? **3 tak.**
- Kya sawaal jude hue hain? **Nahi**. Har `n` ek naya sawaal hai.
- Kya `n` khud shaamil hai? **Haan**, "dono shaamil". To `n = 49` par number 49 ginta hai, aur `n = 48` par nahi.

### Output ke baare me sawaal

- Kya jawab 0 ho sakta hai? **Haan**, `n = 1, 2, 3` ke liye.
- Jawab kitna bada ho sakta hai? `n = 10^10` ke liye ye **9592** hai. Ye chhota hai, par kyun, ye hum problem hal karne ke baad hi dekhenge.
- Kya numbers print karne hain ya sirf ginti? **Sirf ginti.**

> **Note:** Jab koi problem bahut bada `n` de par sirf ginti maange, to aam taur par ginti me koi pattern hota hai. Tez loop dhoondhne se pehle pattern dhoondho.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain. Har ek ke liye hum saare divisors likhte hain.

```text
9   ->  1, 3, 9                 (3 divisors: counts)
```

**Kyun ye example?** Ye sabse aasan number hai jo ginta hai. Iske divisors hain 1, number khud, aur beech me ek aur.

```text
6   ->  1, 2, 3, 6              (4 divisors)
16  ->  1, 2, 4, 8, 16          (5 divisors)
```

**Kyun ye example?** Ye dono jaal hain. 6 chhota aur "simple" lagta hai, par uske chaar divisors hain. 16, 9 ki tarah perfect square hai, par uske paanch divisors hain. To "chhota" niyam nahi hai, aur "perfect square" bhi niyam nahi.

```text
1   ->  1                       (1 divisor)
```

**Kyun ye example?** Ye sabse chhota case hai. `1` ek perfect square hai (`1 × 1`), par uska sirf ek divisor hai. Jo bhi niyam milega use 1 ko bahar rakhna hoga.

```text
4   ->  1, 2, 4                 (3 divisors)
25  ->  1, 5, 25                (3 divisors)
49  ->  1, 7, 49                (3 divisors)
```

**Kyun ye example?** Ab hamare paas ginne wale numbers ki list hai: 4, 9, 25, 49. Inhe dekho: `2 × 2`, `3 × 3`, `5 × 5`, `7 × 7`. Ye primes 2, 3, 5 aur 7 ke squares hain. Aur 16 = `4 × 4` fail hua, jahan 4 prime **nahi** hai.

Kuch observations:

- Ab tak har ginne wala number ek **square** hai.
- Par har square nahi ginta: 1 aur 16 nahi ginte.
- Jo squares ginte hain wo **primes** ke squares hain.

### Brute force

Sabse seedha idea: 1 se `n` tak har `x` ke divisors gino aur jinke theek 3 hon unhe rakho. Hum divisors pairs me ginte hain, jaise lesson me: `i` ko tab tak chalao jab tak `i * i <= x`; jo `i`, `x` ko divide kare wo do divisors deta hai, `i` aur `x / i`, siwaay jab `i * i == x` ho, tab ek.

```python
def divisor_count(x):
    count = 0
    i = 1
    while i * i <= x:
        if x % i == 0:
            count += 1 if i * i == x else 2
        i += 1
    return count


def count_three_divisors(n):
    return sum(1 for x in range(1, n + 1) if divisor_count(x) == 3)
```

Chalo `n = 10` ke liye haath se chalate hain, `x = 1` se shuru karke:

- `x = 1`: 1 divisor. `x = 2`, `3`, `5`, `7`: har ek ke 2 divisors (primes).
- `x = 4`: `i = 1` deta hai 1 aur 4; `i = 2` `2 × 2 = 4` ke saath ek aur deta hai. 3 divisors: **ginta hai**.
- `x = 6`: `i = 1` (1, 6), `i = 2` (2, 3). 4 divisors. `x = 8`: (1, 8), (2, 4). 4 divisors. `x = 10`: (1, 10), (2, 5). 4 divisors.
- `x = 9`: `i = 1` (1, 9), `i = 3` `3 × 3 = 9` ke saath 3 deta hai. 3 divisors: **ginta hai**.

`n = 10` ka jawab 2 hai (numbers 4 aur 9). Dekho kitna kaam 6, 8 aur 10 jaise numbers par gaya jo kabhi ginne hi nahi the. Ye sahi hai, par dheema. `x` ke divisors ginne me lagbhag √x steps lagte hain, aur hum ye `n` tak har `x` ke liye karte hain. `n = 10^10` ke liye ye lagbhag `(2/3) · n · √n` hai, yaani lagbhag `6.7 · 10^14` steps. Bahut dheema.

Chalo complexity ke dabbon me sochte hain. `O(n)` hi 10^10 steps hoga: bahut dheema, to hum har number par **jaa** bhi nahi sakte. `O(√n)` 10^5 steps hoga: bahut tez. To nishana saaf hai. Hume har `x` nahi dekhna; hum lagbhag √n cheezein dekh sakte hain. `n` tak wo √n cheezein kya hain? Sabse natural hain squares `1 × 1, 2 × 2, ..., r × r`.

### Better

Pair wali ginti phir dekho. Divisors pairs `(i, x / i)` me aate hain, aur har pair ginti me **do** jodta hai. **Odd** ginti ka ek hi tareeka hai, aisa pair jisme dono sadasya same hon: `i = x / i`, yaani `i × i = x`. To **sirf perfect squares ke divisors ki ginti odd ho sakti hai**, aur 3 odd hai.

To hume sirf squares `x = r × r` jaanchne hain, `r = 1, 2, 3, ...` ke liye jab tak `r × r <= n`. `n = 10^10` ke liye aise sirf 10^5 squares hain, 10^10 numbers ki jagah.

Par `r × r` ke divisors ginne me abhi bhi lagbhag `r` steps lagte hain (`r × r` ka square root). `1 + 2 + ... + 10^5` jodne par lagbhag `5 · 10^9` steps aate hain. Behtar, par abhi bhi bahut dheema, khaaskar Python me.

### Optimal

Chalo soch poori karte hain. Ek square `x = r × r` lo jahan `r > 1`. Iske divisors me hamesha kam se kam teen numbers hote hain: **1, `r` aur `r × r`**. Agar `x` ke theek 3 divisors hain, to yahi teen **saare** divisors hain. To `x` ka koi aur divisor nahi.

Ab maan lo `r` prime nahi hai. Tab `r` ka koi divisor `d` hai jahan `1 < d < r`. Par tab `d`, `x = r × r` ko bhi divide karta hai, aur `d` na 1 hai, na `r`, na `r × r`. Ye chautha divisor hai. To `r` prime hona hi chahiye.

Aur ulta bhi: agar `p` prime hai, to `p × p` ke divisors theek 1, `p` aur `p × p` hain. Aur kuch nahi, kyunki `p × p` ko divide karne wala akela prime `p` khud hai.

**To kisi number ke theek 3 divisors tabhi hote hain jab wo kisi prime `p` ke liye `p × p` ho, aur tab hamesha hote hain.**

Isse problem aisi cheez ban jaati hai jo hum pehle se kar sakte hain: **un primes `p` ko gino jinke liye `p × p <= n`**. `n = 10^10` ke liye matlab `p` `10^5` tak. Hum `p = 2, 3, 4, ...` par chalte hain jab tak `p * p <= n`, aur har baar jab `isPrime(p)` haan kahe tab 1 jodte hain.

```python
def count_three_divisors(n):
    count = 0
    p = 2
    while p * p <= n:
        if is_prime(p):
            count += 1
        p += 1
    return count
```

Chalo `n = 30` par haath se chalate hain, pehle kadam se:

- `p = 2`: `4 <= 30`, aur 2 prime hai. `count = 1` (number 4).
- `p = 3`: `9 <= 30`, aur 3 prime hai. `count = 2` (number 9).
- `p = 4`: `16 <= 30`, par 4 prime nahi. Koi badlaav nahi.
- `p = 5`: `25 <= 30`, aur 5 prime hai. `count = 3` (number 25).
- `p = 6`: `36 <= 30` false hai, to hum ruk jaate hain. Jawab 3 hai.

`n = 50` ke liye yahi kadam ek round aage jaate hain: `p = 6` par `36 <= 50`, par 6 prime nahi; `p = 7` par `49 <= 50`, aur 7 prime hai, to `count = 4`; `p = 8` par `64 <= 50` false hai, aur hum rukte hain. Jawab 4 hai, jaisa sample kehta hai.

Ye kitna kaam hai? `isPrime(p)` zyada se zyada lagbhag √p steps leta hai, aur √p zyada se zyada `√(10^5)`, lagbhag 316 hai. Jo `p` prime nahi, unme se zyadatar ek-do tries me ruk jaate hain. Kul milakar, `n = 10^10` wale ek sawaal ko lagbhag `3 · 10^6` steps chahiye. Ye second ke ek chhote hisse me chalta hai, Python me bhi.

> **Note:** Humne teen divisors wale number ko kabhi seedha nahi dekha. Humne saabit kiya ki aise numbers kaise dikhte hain, aur phir kuch aasan cheez gini. Pehle ek chhoti baat saabit karna aksar tez program tak pahunchne ka sabse tez raasta hota hai.

Ek galat raasta jo dekhna chahiye: "Better" kadam ke baad ye kehne ka mann karta hai ki "sirf squares ki ginti odd ho sakti hai, to squares gin lo". Ye `⌊√n⌋` deta hai, jo `n = 30` ke liye 3 ki jagah 5 hai. Ye 1 (ek divisor) aur 16 (paanch divisors) ko bhi ginta hai. **Seekh: "sirf squares ho sakte hain" ka matlab "har square hota hai" nahi. Zaroori shart, kaafi shart nahi hoti. Niyam ko hamesha un numbers par test karo jinhe wo andar aane deta hai, sirf un par nahi jinhe bahar rakhta hai.**

Doosra jaal: loop `p = 1` se shuru karna, aise `isPrime` ke saath jisme `n < 2` check nahi. Tab `1 × 1 = 1` gin liya jaata hai, aur har jawab ek zyada aata hai.

Chalo jo mila uska recap karte hain:

1. Divisors pairs me aate hain, to odd ginti ka matlab square.
2. Square `r × r` ke theek 3 divisors tabhi hote hain jab `r` prime ho: tab wo 1, `r`, `r × r` hain.
3. To `isPrime` se un primes `p` ko gino jinke liye `p * p <= n`. `p` aur `n` ko 64 bits me rakho.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `isPrime` 0 aur 1 ke liye false lautata hai? Haan. Aur loop `p = 2` se shuru hota hai, to 1 waise bhi kabhi nahi ginta.
- Kya loop ki shart `p * p <= n` hai, `<=` ke saath? Haan, to `n = 25` par number 25 ginta hai.
- Kya C++ aur Java me `p` aur `n` 64-bit hain? Haan. `n` `10^10` tak jaata hai, aur `p * p` bhi. `int p` ke saath, `p` ke 46340 se aage jaate hi `p * p` overflow ho jaata.
- `n = 1, 2, 3` par kya loop chalta bhi hai? Nahi (`4 > n`), to jawab 0 hai, jaisa hona chahiye.
- Kya `countThreeDivisors` `isPrime` ko bulata hai, jaisa statement kehti hai? Haan.
- Kya har sawaal ke liye ek line print hoti hai, input ke kram me? Haan.
- Kya humne code se pehle niyam ko jaalon par test kiya? Haan: 1 aur 16 bahar hain, 4 aur 49 gine gaye.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: har mila hua prime `p`, uska square, aur har print hone wala jawab.

[[visual:three-divisors-dry-run]]

### Time complexity kya hai?

Loop 2 se `√n` tak har `p` par jaata hai, to ye lagbhag `√n` baar chalta hai. Har `isPrime(p)` zyada se zyada `√p` leta hai, jo zyada se zyada `n^(1/4)` hai. To worst case `O(√n · n^(1/4))` hai. Asal me zyadatar `p` lagbhag turant mana ho jaate hain, aur sirf primes (10^5 se neeche 9592) apna poora loop chalate hain, jisse `n = 10^10` ke liye lagbhag `3 · 10^6` steps aate hain. `t ≤ 3` sawaalon ke saath Time complexity seema ke kaafi andar hai.

### Space complexity kya hai?

`O(1)` extra: kuch variables. Output zyada se zyada 3 lines hai.

### Dilchasp observations

- Jawab bas **√n tak ke primes ki ginti** hai. `n = 10^10` ke liye ye 10^5 se neeche ke primes ki ginti hai, jo 9592 hai.
- Yahi pair wala tark dikhata hai ki **jin numbers ke divisors ki ginti odd hai, wo theek perfect squares hain**. Ye apne aap me ek mashhoor baat hai.
- Problem divisor problem jaisi lagti thi, par code me divisor ginti hai hi nahi. Ek chhote saboot ne `6.7 · 10^14` steps ko `3 · 10^6` bana diya.
- Pichhle problems ka `isPrime` waisa ka waisa dobara use hua. Chhote, bharosemand functions banana baar-baar kaam aata hai.
- Jawab dheere badhta hai. Primes kam hote jaate hain, isliye √n tak ki ginti mote taur par `√n / ln(√n)` hai: `n = 10^10` ke liye lagbhag 8,700, ek mota andaaza jo asli 9592 se thoda kam hai.
- Niyam aage badhta hai: kisi prime `k` ke liye kisi number ke theek `k` divisors tabhi hote hain jab wo kisi prime `p` ke liye `p^(k − 1)` ho. `k = 3` ke liye ye `p × p` hai.

> **Note:** Teen-chaar examples ke saare divisors likhna dheema laga, par poora idea wahin se aaya. 4, 9, 25, 49 ko 1 aur 16 ke saath dekhne se pattern ubhar kar saamne aaya. Code banane se pehle kagaz par examples banao.

### Aam galtiyan

- `n` tak har perfect square ginna. Ye 1, 16, 36, 64 aur aise numbers ginta hai, jinke teen divisors nahi hain.
- 1 ko ginna. Uska ek divisor hai, teen nahi. Ye tab hota hai jab loop 1 se shuru ho aur `isPrime(1)` galti se true kahe.
- `n` tak har number jaanchna. Sahi hai, par `n = 10^10` ke liye bekaar.
- C++ ya Java me `p` ya `n` ke liye `int` lena. `n` khud fit nahi hota, aur `p * p` 46340 ke baad overflow hota hai.
- Strict `<` ke saath `p * p < n` likhna. Tab `n = 49` par 49 khud chhoot jaata hai.
- Loop tez karne ke liye sirf odd `p` try karna aur bhool jaana ki 2 prime hai. Tab 4 kabhi nahi ginta, aur `n = 4` se aage har jawab ek kam aata hai.

### Edge cases jo hamare tests jaanchte hain

`n = 1, 2, 3`, jahan jawab 0 hai; `n = 4`, pehla ginne wala number; `n = 8`, `9`, `15` aur `16`, ek prime square aur ek non-prime square ke aas-paas; `n = 24`, `25`, `36`, `48`, `49` aur `100`; `31 × 31 = 961` aur `97 × 97 = 9409` ke aas-paas ki seemaayein; `10^10` se neeche sabse bada prime square, `99991 × 99991 = 9998200081`, aur uske theek neeche ka number; aur khud `n = 10^10`, jawab 9592 ke saath.

### Interview follow-ups

- "Kin numbers ke theek 4 divisors hote hain?" Do tarah ke: do alag primes ke liye `p × q`, aur `p × p × p`. Inhe `n` tak ginna ek achhi mushkil practice hai.
- "Agar `10^5` sawaal hote to?" Tab tum `10^5` tak ke saare primes ek baar nikaalte (sieve se, aage ke chapter me) aur har sawaal ka jawab `√n` tak ke primes gin kar dete.
- "Theek 3 divisors wale `n` tak ke saare numbers ka **sum** kya hai?" Wahi loop, par 1 ki jagah `p * p` jodo. `n = 50` ke liye ye `4 + 9 + 25 + 49 = 87` hai.
- "`n` tak kitne numbers ke divisors ki ginti odd hai?" Perfect squares, to jawab `⌊√n⌋` hai. Dekho kaise wo galat solution ek alag sawaal ka sahi jawab ban jaata hai.

**Reflection naye idea ko purane se jodta hai: lesson ke divisor pairs ne bataya ki kaunse numbers dekhne hain, aur pehle ke problems ke `isPrime` ne ginti ki. Naya problem aksar do purane idea hote hain, ek chhote saboot se jude hue.**

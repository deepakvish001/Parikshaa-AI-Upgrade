## Samasya

**Size k ka square tile set k · k tiles leta hai. `n` tiles ke budget wale har customer ke liye print karo ki kitne sizes k = 1, 2, 3, … fit hote hain, yani kitne k ke liye k · k ≤ n.**

```
Input:
4
1
10
16
24

Output:
1
3
4
4
```

10 tiles me sizes 1, 2 aur 3 fit hote hain, kyunki unhe 1, 4 aur 9 tiles chahiye. Size 4 ko 16 tiles chahiye, jo zyada hain. Theek 16 tiles me size 4 bhi fit hota hai. 24 tiles me size 5 ko 25 chahiye, ek tile zyada, to jawab 4 hi rehta hai.

## Samasya samjho

Turant hal par mat koodo. Pehle limits padho, kyunki is samasya me wahi sab kuch tay karti hain.

> **Note:** Interview me yahan poochhne wale 2 sawaal hain "n kitna bada hai?" aur "kitni queries?". 10^18 tak ka n har us cheez ko rok deta hai jo sizes par ek ek karke chalti hai. Ye types ki chetavani bhi deta hai: 10^18 ko 64 bits chahiye.

Statement ko tod kar dekho:

- **Size k ka set k · k tiles leta hai.** To fit hone wale sizes 1, 2, 3, … kisi sabse bade size r tak hain.
- **k · k ≤ n.** Agar size k fit hota hai, to har chhota size bhi fit hota hai. To jawab bas sabse bada fit hone wala size r hai.
- **Jawab r hai.** Sizes 1 se r tak theek r sizes hain. Maths me r n ka square root hai, neeche round kiya hua, likha jaata hai ⌊√n⌋.
- **Kai customers.** Kul `t` customers hain, aur har ek ki ek output line hai.

To poori samasya ye hai: ⌊√n⌋ exact nikalo, kai baar.

```
square_sizes(n) -> the largest r with r * r <= n
```

### Input ke sawaal

- Kitne customers? **1 se 10^5 tak.**
- n kitna bada? **1 se 10^18 tak.** Ye 32-bit `int` se bahut upar hai, jo lagbhag 2.1 · 10^9 par rukta hai. Ye C++ ke 64-bit `long long` ya Java ke `long` me aata hai, jo lagbhag 9.2 · 10^18 tak jaate hain.
- Kya n hamesha kam se kam 1 hai? **Haan.** To size 1 hamesha fit hota hai aur jawab kabhi 0 nahi.

### Output ke sawaal

- Jawab kitna bada ho sakta hai? n = 10^18 par jawab theek 10^9 hai, kyunki 10^9 · 10^9 = 10^18. Ye `int` me aata hai. Par checks r · r ≤ n ko 64 bits chahiye.
- Kya har customer ka ek jawab hai? **Haan**, har line me ek number.
- Ye kitna output hai? 10^5 tak lines, har ek me 10 tak digits, lagbhag 1 MB. Ise ek string me banakar ek baar print karna tez rakhta hai.

## Hal tak pahuncho

Chalo kuch budgets haath se karte hain.

**Example 1:** `n = 10` → 3, kyunki 3 · 3 = 9 ≤ 10 aur 4 · 4 = 16 > 10.

**Kyun ye example?** Ye chhota hai aur perfect square nahi. Jawab agle square se theek pehle wala size hai.

**Example 2:** `n = 16` → 4.

**Kyun ye example?** 16 perfect square hai. Test `≤` hai, `<` nahi, to size 4 fit hota hai. `<` use karne par yahan 3 print hoga.

**Example 3:** `n = 24` → 4.

**Kyun ye example?** Ye square 25 se 1 kam hai. Jawab jaldi nahi badalna chahiye. k · k − 1 jaise numbers me hi zyada tar bugs chhupe hote hain, aage dekhenge.

**Example 4:** `n = 10^18` → 10^9.

**Kyun ye example?** Ye sabse bada n hai, aur perfect square hai. Isse pata chalta hai ki checks ke numbers kitne bade hote hain.

**Example 5:** `n = 10^18 − 1` → 999999999.

**Kyun ye example?** Ye ek bahut bade perfect square se 1 kam hai. Ye ek example neeche ke 2 sabse common solutions tod deta hai. Ise yaad rakho.

Observations:

- Jawab sirf perfect squares par badalta hai: n = 9 se 15 tak ye 3 hai, phir n = 16 se 24 tak 4, aur aise hi.
- To jawab sabse bada r hai jiske liye r · r ≤ n. Yahi ⌊√n⌋ hai.
- Size k fit ho to har chhota size kyun fit hota hai? Agar j < k, to j · j < k · k ≤ n. Chhote positive numbers ka guna chhota product deta hai. To fit hone wale sizes hamesha bina gap ka block 1, 2, …, r banate hain, aur unhe ginna r dhoondhne jaisa hi hai.
- Mushkil idea me nahi hai. Mushkil hai 10^18 tak ke n ke liye ⌊√n⌋ **exact** aur tez nikalna.

### Brute force

Seedha tareeka hai sizes ek ek karke try karna:

```
for each customer n:
    k = 0
    while (k + 1) * (k + 1) <= n:
        k = k + 1
    print k
```

Ye saaf taur par sahi hai. Ab steps gino, jaisa ye chapter sikhata hai. Loop har fit hone wale size ke liye ek baar chalta hai, yani ⌊√n⌋ baar. n = 10^18 par ye **ek** customer ke liye 10^9 steps hain. Lagbhag 10^8 simple steps per second par, akela ye lagbhag 10 seconds hai. 10^5 aise customers ke saath ye 10^14 steps hain, ek din se zyada.

Lesson ki table dekho. Uski aakhri row kehti hai: "n 10^18 tak → O(log n) ya O(1), formula, aadha karna". Wo row hamara case hai. Jo bhi n ya √n ki tarah badhta hai, wo bahut dheema hai.

> **Note:** √n tak ka loop tez lagta hai kyunki √n n se bahut chhota hai. Par √(10^18) phir bhi 10^9 hai. Apni step ginti me hamesha asli number daalo.

### Better: binary search

Jawab r 0 se 10^9 + 1 me sabse bada number hai jiske liye r · r ≤ n. Check "k · k ≤ n" chhote k ke liye true aur bade k ke liye false hai, ek switch point ke saath. Binary search ko theek yahi shape chahiye.

```
lo = 0, hi = 10^9 + 1
while lo < hi:
    mid = (lo + hi + 1) / 2
    if mid * mid <= n: lo = mid
    else: hi = mid - 1
answer = lo
```

Chalo ise Example 3, n = 24, par trace karte hain, chhoti shuruaati range 0 se 10 ke saath taaki page par aa jaaye:

```
lo  hi   mid   mid * mid   fits?   new range
 0  10    5       25        no      0..4
 0   4    2        4        yes     2..4
 2   4    3        9        yes     3..4
 3   4    4       16        yes     4..4
answer 4
```

`(lo + hi + 1) / 2` kyun, `(lo + hi) / 2` kyun nahi? Jab lo = 3 aur hi = 4, seedha beech 3 hai. Agar 3 fit hota hai, hum phir lo = 3 karte hain, aur loop kabhi khatam nahi hota. Beech ko upar round karne se har step aage badhta hai.

Har step range ko aadha karta hai, to ye lagbhag log2(10^9) ≈ 30 steps leta hai. 10^5 customers ke liye kul 3 · 10^6 steps. Ye aaram se pass hota hai.

Kya `mid * mid` safe hai? mid zyada se zyada 10^9 + 1 hai, to mid · mid zyada se zyada lagbhag 10^18 + 2 · 10^9 + 1. Ye 9.2 · 10^18 se neeche hai, to `long long` aur `long` kaafi hain. `int` me ye turant overflow hota.

Is method me floating point numbers bilkul nahi, jo ise bahut safe banata hai. Hamara brute check ise har test jaanchne ke liye use karta hai.

### Optimal

Zyada tar languages me square root function hai. 1 step me `sqrt(n)` lagbhag √n deta hai, aur hum use neeche round karte hain. To seedha `(long long)sqrt((double)n)` kyun na print karein?

Example 5, n = 10^18 − 1, try karo. Function `sqrt` ek `double` leta hai. `double` number ke 53 bits rakhta hai, lagbhag 16 exact decimal digits. Hamare n me 18 digits hain. 10^18 ke paas `double` sirf 128 ke multiples rakh sakta hai. To value 999999999999999999 sabse paas wale aise multiple tak round hoti hai, jo theek 10^18 hai. Phir `sqrt(10^18)` theek 10^9 hai, aur code 1000000000 print karta hai. **Lekin ye galat jawab deta hai!** Sahi jawab 999999999 hai, kyunki 10^9 · 10^9 = 10^18 > 10^18 − 1.

Kaunsi values bare `sqrt` ko todti hain? Chhote n ke liye ye sahi hai, aur isiliye ye har wo sample pass karta hai jo tum haath se try karte ho. Dikkat bade perfect square se theek neeche wale numbers me hai, k · k − 1. Inka asli square root lagbhag k − 1 / (2k) hai, k se zara sa neeche. Jaise hi k 2^26 ≈ 6.7 · 10^7 paar karta hai, k ke paas padosi `double` values ka gap us zara se hisse ke dugne se zyada ho jaata hai, to sabse paas ke `double` tak round karne par theek k milta hai. 2^53 ≈ 9 · 10^15 ke upar ye aur bigadta hai, kyunki `sqrt` ke dekhne se pehle n khud round ho jaata hai, jaise Example 5 me. Humne 6 · 10^7 se lagbhag 9.5 · 10^7 tak har k jaancha: 2^26 ke upar har k par bare version k · k − 1 par galat hai. Hamare tests jaise 10^8 se 10^9 tak ke k ke saath, ye humari try ki hui saari 100,000 random values par galat tha. To ye koi rare corner case nahi. Bade n ke liye ye normal case hai.

Ye `sqrt` ka bug nahi hai. `double` bas in numbers me fark nahi kar sakta. 2^26 se upar ke k ke saath k · k − 1 jaisa har number khatre me hai, aur tests me aise das hazaaron hain.

> **Note:** `double` whole numbers ke liye sirf 2^53 tak exact hai, lagbhag 9 · 10^15. Uske upar wo chupchaap round karta hai. Jab bhi koi value 2^53 paar kar sakti ho, jo bhi exact hona chahiye uske liye use integer type me rakho.

Fix seedha aur bahut tez hai: **`double` square root ko andaaza maano, phir exact integer checks se use theek karo.**

```
r = (long long) sqrt((double) n)
while r * r > n:            r = r - 1
while (r + 1) * (r + 1) <= n:  r = r + 1
```

Pehla loop r ko ghatata hai jab tak wo bahut bada hai. Doosra loop r ko badhata hai jab tak agla size bhi fit hota hai. Jab dono loops rukte hain, r · r ≤ n aur (r + 1) · (r + 1) > n. Yahi ⌊√n⌋ ki paribhasha hai. To jawab sahi hai **andaaza chahe jo ho**: loops kisi bhi andaaze ko theek kar dete. Andaaza sirf ye tay karta hai ki kitne fix steps chahiye.

Andaaza kitna galat ho sakta hai? 10^18 ke paas rounding n ko zyada se zyada 64 hilati hai, 128 ke gap ka aadha. n ko 64 hilane se √n lagbhag 64 / (2 · 10^9) hilta hai, jo lagbhag 3 · 10^−8 hai. `sqrt` khud bhi aakhri bit tak sahi hai. To andaaza kabhi 1 se zyada galat nahi hota, aur loops zyada se zyada 1 ya 2 baar chalte hain. Har customer O(1) leta hai.

Chalo ise mushkil values par chalate hain:

```
n = 999999999999999999:   guess r = 1000000000
                          r * r = 10^18 > n      -> r = 999999999
                          (r + 1)^2 = 10^18 > n  -> stop.  answer 999999999
n = 999999998000000000:   guess r = 999999999
                          r * r = 999999998000000001 > n  -> r = 999999998
                          answer 999999998
n = 1000000000000000000:  guess r = 1000000000
                          r * r = n, not > n; (r + 1)^2 > n  -> answer 1000000000
```

Kya fix khud overflow se safe hai? Andaaza zyada se zyada 10^9 hai, aur r + 1 zyada se zyada 10^9 + 1. To (r + 1) · (r + 1) zyada se zyada lagbhag 10^18 + 2 · 10^9 + 1 hai, jo signed 64-bit type me aata hai. r ko C++ me `long long` aur Java me `long` rakho, taaki products 64-bit hon. Agar r `int` hota, to `r * r` `int` me compute hota aur overflow hota.

**Doosra jaal: n padhna.** Square root perfect ho sakta hai aur phir bhi galat jawab print ho, agar padhte waqt n kharab ho gaya. Java me `StreamTokenizer` ek popular tez reader hai, par wo har number ko `double` bana deta hai. To wo 999999999999999999 ko 10^18 padhta hai, pehle jaisi hi rounding, aur fix wala code phir galat n ke liye 10^9 jawab deta hai. `Scanner.nextLong()` exact hai par dheema. Reference digits haath se `long` me padhta hai, jo exact bhi hai aur tez bhi. C++ me `long long` me `cin >> n` exact hai. JavaScript me `Number` ke paas `double` jaise hi 53 bits hain, isliye reference n aur checks ke liye `BigInt` use karta hai.

**`sqrtl` ya `isqrt` ka kya?** Zyada tar Linux judges par C++ me `sqrtl` 80-bit `long double` par chalta hai jisme number ke liye 64 bits hain. Wo 10^18 − 1 exact rakhta hai. Par kuch compilers par `long double` bas ek `double` hai, isliye us par bharosa safe nahi. Dono haalat me fix loops rakho. Python me `math.isqrt(n)` hai, jo kisi bhi size ke liye exact hai. Python reference C++ aur Java jaisa hi andaaza aur fix use karta hai, taaki neeche ka dry run teeno, yani 3 se match kare.

## Code likho

Code se pehle sanity checks:

- Kya n **64-bit integer** ki tarah padha gaya, kabhi `double` ke through nahi? (C++ me `long long`, Java me `long` me haath se likha reader, JavaScript me `BigInt`.)
- Kya r 64-bit variable hai, taaki `r * r` aur `(r + 1) * (r + 1)` overflow na hon?
- Kya badhane wale loop me test `<=` hai, taaki perfect squares gine jaayein?
- Kya output ek string me banakar ek baar print hota hai? 10^5 tak lines ho sakti hain.

[[code-tabs]]

C++ aur Java code line by line ek jaisa hai: ek `double` andaaza, phir 64-bit products ke saath 2 chhote `while` loops. Input reader hi asli fark hai. Python me integers kabhi overflow nahi hote, aur `int(math.sqrt(n))` andaaza hai. JavaScript me andaaza `Math.sqrt(Number(n))` se aata hai, aur checks `BigInt` values par chalte hain.

> **Note:** "Floating point se andaaza, integers se fix" ek pattern hai jo tum phir use karoge: cube roots ke liye, logarithms ke liye, kisi bhi formula ke liye jo float lagbhag sahi deta hai.

## Jaancho aur seekho

Chalo code ko 4 customers par chalate hain: 10, 16, 999999999999999999 aur 999999998000000000 tiles. Andaaza aur fix dekho.

[[visual:tiles-dry-run]]

10 aur 16 ke liye `double` exact hai, to andaaza pehle se sahi hai: 3 aur 4. Dono, yani 2 badi values ke liye andaaza 1 zyada hai. Dono cases me r · r n se zyada hai, pehla loop r ko ek baar ghatata hai, aur jawab 999999999 aur 999999998 hain. Badhane wala loop in values par kabhi nahi chalta, par safety net ki tarah code me rehta hai.

**Time complexity:** har customer O(1), kul O(t). Sizes par loop har customer O(√n) tha, ek customer ke liye 10^9 steps tak. Binary search O(log n) tha, lagbhag 30 steps.

**Space complexity:** output ke alawa O(1).

Dilchasp baatein:

- **Table ne raasta dikhaya.** 10^18 tak ka n matlab O(log n) ya O(1). Binary search aur fix wala square root dono fit hote hain.
- **Float tez hokar bhi galat ho sakta hai.** `double` square root 1 step hai, par bade n ke liye sirf andaaza hai.
- **Padhna bhi sahi hone ka hissa hai.** Galat padhe n par sahi formula galat jawab hai.

Humne kaise test kiya:

- Exact Python integers wale binary search ne har test jaancha, chhota aur bada.
- 10^8 aur 10^9 ke beech ke k ke saath das hazaaron values k · k − 1, k · k aur k · k + 1 missing fix aur `double` reader ko pakadti hain.
- 2^53 aur 2^32 ke aas paas ki values test karti hain ki `double` aur `int` kahan exact nahi rehte.
- Ek akela bahut bada n sizes par loop ko pakadta hai, jise uske liye 10^9 steps chahiye.

Aam galtiyan:

- √n tak sizes par loop (bahut dheema).
- Bina fix ke `(long long)sqrt((double)n)` par bharosa.
- n ko `double` ke through padhna, jaise Java me `StreamTokenizer` ya JavaScript me `Number`.
- r ke liye `int`, jisse `r * r` overflow hota hai.
- `≤` ki jagah `<`, jo har perfect square kho deta hai.

Is chapter ki related samasyayein: `operations-to-seconds` (step ginti ko seconds me badalna, jaisa humne loop ke liye kiya) aur `subset-target-small` (ek aur samasya jahan limits method ka naam leti hain, par wahan wo 2^n allow karti hain).

Interview follow-ups:

- **l aur r ke beech kitne perfect squares hain?** Wahi function do baar use karo: jawab ⌊√r⌋ − ⌊√(l − 1)⌋ hai. l = 10 aur r = 50 par ye 7 − 3 = 4 hai, squares 16, 25, 36 aur 49.
- **Cubes ka kya, k · k · k ≤ n?** `cbrt` se andaaza lo aur isi tarah 2 loops se fix karo. 10^18 tak ke n ke liye jawab zyada se zyada 10^6 hai, aur (r + 1)^3 64 bits me rehta hai.
- **Agar n 10^36 tak ja sake to?** Tab r 10^18 tak jaata hai aur r · r ko lagbhag 120 bits chahiye. C++ me `__int128`, Java me `BigInteger`, ya Python me `math.isqrt` ke saath seedhe integers use karo, aur `double` andaaze ki jagah binary search.
- **Agar t 10^7 hota to?** O(1) method phir bhi lagbhag 10^7 chhote steps leta hai, jo theek hai. Par tab input khud lagbhag 200 MB hai, to use tez padhna asli limit ban jaata hai. Isiliye judge t ko 10^5 par rakhta hai.
- **Sabse bada fit hone wala square kaunsa hai?** Bas r · r. n = 24 par ye 16 hai. Sabse bade set ke baad bachi tiles n − r · r hain, yahan 8.
- **1 se n tak kin numbers ke divisors ki ginti odd hai?** Theek perfect squares ki, kyunki divisors d aur n / d ke jodon me aate hain, aur sirf square ke liye dono, yani 2 mil jaate hain. To ginti phir se ⌊√n⌋ hai.

**Revision card:** jawab = ⌊√n⌋; andaaza r = (long long)sqrt((double)n), phir jab tak r · r > n r ghatao aur jab tak (r + 1) · (r + 1) ≤ n r badhao; n ko 64-bit integer ki tarah padho; 10^18 − 1 wo test hai jo bare `sqrt` ko todta hai.

**Float tumhe tez andaaza deta hai. Integers tumhe exact jawab dete hain. Dono use karo, isi kram me.**

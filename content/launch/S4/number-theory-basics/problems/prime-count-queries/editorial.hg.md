## Samasya

**`q` players me se har ek 10^6 tak ka ek number `n` bolta hai. Har ek ke liye print karo ki 1 se `n` tak, `n` ko milakar, kitne prime numbers hain.**

```
Input:
5
10 1 2 30 20

Output:
4
0
1
10
8
```

30 tak ke primes 2, 3, 5, 7, 11, 13, 17, 19, 23 aur 29 hain. 10 tak unme se 4 hain (2, 3, 5, 7). 1 tak koi nahi. 2 tak 1 hai, khud number 2. 30 tak saare 10 hain, aur 20 tak pehle 8.

## Samasya samjho

Turant code par mat koodo. Prime ginti waisi hi lagti hai jaisi problem hum pichhle stages me 1 number aur ek loop se kar chuke hain. Yahan nayi cheez hai shabd **bahut**: bahut saare players, har ek ka bada `n`. To pehle theek se samjho ki kya poocha hai, aur phir ki limits kitna kaam karne deti hain.

Task, tukde tukde me:

- **Prime** ke theek 2 divisors hote hain, 1 aur khud. To 2 prime hai (akela even prime), 1 prime **nahi** hai (uska 1 hi divisor hai), aur 0 bhi prime nahi hai.
- **1 se `n` tak, `n` milakar.** Agar `n` khud prime hai, to wo ginta hai. `n = 7` ke liye jawab 4 hai (2, 3, 5, 7), 3 nahi. Ye "milakar" pehli jagah hai jahan off-by-one chhupta hai.
- **Har player ka ek jawab, input ke order me.** Numbers sorted nahi hain, aur same number do baar aa sakta hai.
- **Hum gintiyan print karte hain,** khud primes nahi.

Hal ka dhaancha, hal jaanne se pehle:

```
read q and the q numbers -> prepare something once -> for each n: answer quickly -> print q lines
```

Wo beech wala dabba, "ek baar kuch taiyaar karo", is problem ki poori seekh hai. Jab ek hi tarah ka sawaal `10^5` baar aata hai, to hum har sawaal shuru se hal karna band karte hain aur ek table banaate hain jo sabka jawab de.

> **Note:** Jab problem "`q` queries" kahe, to `q` ki limit aur har query ki limit ek saath dekho. Unka gunaa seedhe tareeke ka kaam hai. Agar wo 10^8 se bahut upar hai, to plan hona chahiye: ek baar precompute karo, phir har query O(1) ya O(log) me jawab do.

### Input ke baare me sawaal

- Kitne players? **1 se 10^5 tak.**
- `n` kitna bada? **1 se 10^6 tak.** `n = 1` allowed hai, aur uska jawab 0 hai.
- Kya numbers sorted hain? **Nahi.** Aur repeat ho sakte hain.
- Kya `n` khud prime ho sakta hai? **Haan,** aur tab use ginna zaroori hai.

### Output ke baare me sawaal

- Kya hamesha jawab hai? **Haan,** ek ginti, kam se kam 0.
- Ginti kitni badi ho sakti hai? **Zyada se zyada 78498,** 10^6 tak primes ki ginti. Ye aaram se `int` me aata hai.
- Kitni lines? **Theek `q`,** har player ki 1.

Gintiyan chhoti hain, to output ko 64-bit numbers nahi chahiye. Par "64-bit" yaad rakho: wo sieve ke andar wapas aayega, aisi jagah jahan chhootna aasaan hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** numbers `10 1 2 30 20` → `4 0 1 10 8`.

**Kyun ye example?** Isme `n = 1` hai (jawab 0), `n = 2` hai (sabse chhota prime, jo khud ko ginta hai), aur kuch normal values. Sab zyada se zyada 30 hain, itne chhote ki har prime haath se likh sako, to har jawab check kar sakte hain.

**Example 2:** numbers `1000000 999983 4` → `78498 78498 2`.

**Kyun ye example?** Ye sabse bade allowed `n` tak pahunchta hai. 999983 10^6 se neeche ka sabse bada prime hai, isliye 2 bade jawab barabar hain: 999984 aur 10^6 ke beech koi prime nahi. Jo tareeka 1 bade `n` ke liye slow hai wo yahan dikh jaata hai.

**Example 3:** numbers `7 6 1 3` → `4 3 0 2`.

**Kyun ye example?** 7 aur 3 prime hain aur unhe khud ko ginna hai. 6 prime nahi hai, to uska jawab 7 se 1 kam hai. Jo hal `n` tak ke bajaay `n` se **neeche** ke primes ginta hai wo yahan `3 3 0 1` print karta hai.

Chalo index 0 se shuru karte hain aur Example 3 slow tareeke se karte hain, jaise pichhle stages me seekha. `n = 7` ke liye har `x` ko 2 se 7 tak test karo:

- `x = 2`: pehla divisor `d = 2` hai, par `2 · 2 = 4 > 2`, to aazmaane ko kuch nahi. Prime. Ginti 1.
- `x = 3`: `2 · 2 = 4 > 3`, aazmaane ko koi divisor nahi. Prime. Ginti 2.
- `x = 4`: `4 % 2 = 0`. Prime nahi.
- `x = 5`: `5 % 2 = 1`, aur `3 · 3 = 9 > 5`. Prime. Ginti 3.
- `x = 6`: `6 % 2 = 0`. Prime nahi.
- `x = 7`: `7 % 2 = 1`, aur `3 · 3 = 9 > 7`. Prime. Ginti 4.

To 7 ka jawab 4 hai. Phir `n = 6` ke liye hum 2 se 6 tak yahi phir karte, aur 3 paate. Dhyaan do ki humne abhi 2, 3, 4, 5, 6 doosri baar test kiye. Agla player hume teesri baar test karwaata.

Observations:

- **Kisi number ka prime hona kabhi nahi badalta.** 97 prime hai ya nahi, ye is par nirbhar nahi ki kaunsa player poochh raha hai. To har dohraaya test sirf barbaadi hai.
- **Saari queries ek hi range ke baare me hain,** 1 se kisi `n` tak, jahan `n ≤ 10^6`. Sabse bade `n` tak har `x` ke liye "kya `x` prime hai?" ki ek table har player ka kaam karti hai.
- **"1..`n` me kitne primes" ek prefix count hai.** Table ban jaaye to `cnt[n] = cnt[n - 1] + (1 if n is prime)`. Ye prefix sums wala hi idea hai: ek baar banao, har query O(1) me.
- **Table khud trial division se nahi banani chahiye.** Ek tez tareeka hai: multiples kaato.

### Brute force

Seedha tareeka har player ko alag se jawab deta hai.

```
for each n:
    count = 0
    for x = 2 to n:
        if x has no divisor d with 2 <= d and d * d <= x: count = count + 1
    print count
```

Ye saaf sahi hai: ye range ka har number S1 wale tareeke se test karta hai. Par kitna slow? `n = 10^6` wale 1 player ke liye ye lagbhag 10^6 numbers test karta hai. Har prime akela `√x ≈ 1000` divisions tak leta hai, aur 10^6 se neeche 78498 primes hain, to **1** player ke liye hi lagbhag 7.8 · 10^7 divisions. 10^5 players ke saath lagbhag **10^5 · 10^6 = 10^11 numbers test karne** padte hain, aur divisions usse kai guna. Koi bhasha ye 1 second me nahi karti; isme ghante lagenge. Hamara `wrong-trial-each.java` theek yahi program hai, aur bade tests use rok dete hain.

"Better" idea bhi, ki har number sirf ek baar test karo aur jawab cache karo, table ke liye worst case me lagbhag `10^6 · 1000 / 2` divisions leta hai. Chalta hai, par ek tareeka hai jo aasaan bhi hai aur tez bhi.

> **Note:** Kisi loop ko query loop se bahar nikaalna competitive programming ka sabse aam speed-up hai. Poochho: "Kya ye kaam query par nirbhar hai?" Agar nahi, to use queries se pehle ek baar karo.

### Optimal

**Sieve of Eratosthenes** 0 se `m` tak har `x` ke liye poori table "kya `x` prime hai?" banaati hai, bina kisi number ko division se test kiye. Idea hai **test** karne ke bajaay **kaatna**:

1. 2 se `m` tak har number ko "prime" mark karo. 0 aur 1 ko "not prime" mark karo.
2. Sabse chhota number `p` lo jo abhi bhi marked hai. Wo prime hai: agar uska koi chhota divisor hota, to us divisor ka prime factor use pehle hi kaat chuka hota.
3. `p` ke multiples kaato: unka divisor `p` hai, to wo prime nahi hain.
4. Agle marked number par jao aur dohraao.

Do details ise tez aur sahi banaati hain.

**Detail 1: kaatna `p · p` se shuru karo.** Multiples `2p, 3p, ..., (p - 1) · p` sab ka `p` se chhota ek factor hai, to kisi chhote prime ne unhe pehle hi kaat diya. `p = 5` ke liye: 10 ko 2 ne kaata, 15 ko 3 ne, 20 ko 2 ne. 5 ka pehla multiple jo abhi bhi marked ho sakta hai wo 25 hai. To andar ka loop `j = p · p, p · p + p, p · p + 2p, ...` `m` tak chalta hai.

**Detail 2: jab `p · p > m` ho to bahar ka loop rok do.** Agar `p · p > m`, to kaatna `m` ke aage se shuru hota, to kuch karne ko nahi bacha. Har composite number `x ≤ m` ka ek prime factor zyada se zyada `√x ≤ √m` hai, to tab tak wo kat chuka hai. `m = 10^6` ke liye bahar ka loop `p = 1000` par rukta hai.

Ab wo hissa jahan 64 bits wapas aate hain. Kai learners detail 1 rakhte hain par detail 2 bhool jaate hain, aur bahar ka loop poora `m` tak chalaate hain:

```cpp
for (int p = 2; p <= m; p++)
    if (isPrime[p])
        for (int j = p * p; j <= m; j += p) isPrime[j] = 0;
```

Theek lagta hai, aur chhote `m` ke liye hai bhi. Par ab `p` 10^6 tak jaata hai, aur `p * p` 32-bit `int` me nikalta hai. Sabse bada `int` `2^31 - 1 = 2147483647` hai. `46340 · 46340 = 2147395600` abhi aata hai, par `46341 · 46341 = 2147488281` nahi. 46341 ya usse upar ka pehla prime 46349 hai. Jab `p = 46349`, `p * p` ghoom kar **negative** number ban jaata hai, check `j <= m` true hai, aur program `isPrime[negative]` me likhta hai. **Isse crash milta hai, ya usse bura, chupchaap galat jawab!** Hamara `wrong-int-square.cpp` theek yahi karta hai, aur `46349` wala test use pakadta hai. Seekh: ya to loop sirf `p * p <= m` tak chalao, ya square 64 bits me nikaalo (C++ me `long long`, Java me `long`). Hum dono karte hain.

Phir **prefix count**. Maan lo `cnt[x]` `1..x` me primes ki ginti hai. Tab:

```
cnt[0] = 0
cnt[x] = cnt[x - 1] + (1 if isPrime[x] else 0)
```

aur player ka jawab `cnt[n]` hai. 1 lookup.

Chalo Example 1 chalaate hain. Sabse bada number `m = 30` hai, to hum 30 tak sieve karte hain.

- `p = 2`: abhi marked, aur `2 · 2 = 4 ≤ 30`. 4, 6, 8, ..., 30 kaato.
- `p = 3`: abhi marked, aur `3 · 3 = 9 ≤ 30`. 9, 12, 15, 18, 21, 24, 27, 30 kaato. Inme se kuch (12, 18, 24, 30) pehle hi kate the; koi baat nahi.
- `p = 4`: 2 ne kaat diya, to chhod do.
- `p = 5`: abhi marked, aur `5 · 5 = 25 ≤ 30`. 25 aur 30 kaato.
- `p = 6`: `6 · 6 = 36 > 30`. Ruko.

Jo marked bacha: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29. Ye 10 primes hain, aur humne kuch bhi divide nahi kiya. Dhyaan do ki 7, 11 aur 13 ne kuch nahi kaata: unke squares 49, 121 aur 169 30 ke aage hain.

Jin values ki zaroorat hai unpar prefix counts:

```
x:      1  2  10  20  30
cnt[x]: 0  1   4   8  10
```

Players 10, 1, 2, 30, 20 poochhte hain, to hum 4, 0, 1, 10, 8 print karte hain.

Ab baaki galat raaste.

Pehla hai bhoolna ki **1 prime nahi hai**. Sieve "sab prime hai" se shuru hoti hai aur sirf primes ke multiples kaatti hai. 1 kisi prime ka multiple nahi, to agar hum use khud mark na karein, to wo marked reh jaata hai. Tab `cnt[1] = 1`, aur har jawab 1 zyada hota hai. Example 1 turant dikhata hai: `n = 1` wale player ko 0 ki jagah 1 milta. Hamara `wrong-one-is-prime.py` ye galti karta hai.

Doosra hai **khiska hua prefix array**. Kuch learners gintiyan `cnt[i + 1] = cnt[i] + isPrime[i]` se banaate hain, jo "`i + 1` se neeche ke primes" store karne ka sahi tareeka hai. Par tab `cnt[n]` ka matlab "`0..n - 1` me primes" hai, yaani `n` se **neeche** ke primes. Jab `n` prime hai to wo chhoot jaata hai. Example 3 ise pakadta hai: `n = 7` 3 deta hai. Hamara `wrong-primes-below-n.java` yahi karta hai. **Ek baar tay karo ki `cnt[x]` ka matlab kya hai, comment me likho, aur `x = 2` par check karo:** hamare matlab se `cnt[2]` 1 hona chahiye.

> **Note:** Prefix array ke 2 aam matlab hote hain: "`x` tak, use milakar" ya "`x` se pehle". Dono theek hain. Bugs tab aate hain jab ek banaao aur doosre ki tarah padho. Sabse chhote case par test karo jahan farak dikhe, yahan `n = 2`.

**Ye sahi kyun hai?** Sieve ke baad `isPrime[x]` theek `m` tak ke primes ke liye true hai: har composite `x` ka ek prime factor `p ≤ √x` hai, aur us `p` ne `x` ko kaata (kyunki `x ≥ p · p`), jabki prime kabhi kisi chhote prime ka multiple nahi hota, to wo kabhi nahi katta. Phir `cnt[n]` `isPrime[1..n]` jodta hai, jo theek 1 se `n` tak primes ki ginti hai.

Sieve kitna kaam hai? Prime `p` lagbhag `m / p` numbers kaatta hai, to kul lagbhag `m · (1/2 + 1/3 + 1/5 + 1/7 + ...)` hai, `√m` tak ke primes par. `1/p` ka ye jod `log log m` jaisa badhta hai, jo `m = 10^6` ke liye lagbhag 2 hai. To sieve kuch million kadam karti hai, 10^11 nahi. Prefix count `m` kadam ka 1 aur pass hai, aur har player 1 kadam.

**C++: 64-bit square ke saath sieve, phir prefix count.**

```cpp
vector<char> isPrime(m + 1, 1);
isPrime[0] = 0;
isPrime[1] = 0;
for (long long p = 2; p * p <= m; p++) {
    if (isPrime[p]) {
        for (long long j = p * p; j <= m; j += p) isPrime[j] = 0;
    }
}
vector<int> cnt(m + 1, 0);
for (int x = 1; x <= m; x++) cnt[x] = cnt[x - 1] + isPrime[x];
// each player: print cnt[n]
```

Hum `vector<char>` use karte hain, har number ka 1 byte, to 10^6 numbers lagbhag 1 MB lete hain. `vector<bool>` ek byte me 8 numbers pack karta aur chalta bhi; access thoda slow hai, par memory kam leta hai, jo tab maayne rakhta hai jab sieve 10^7 ya usse upar jaaye.

**Java: wahi `boolean[]` ke saath.**

```java
boolean[] isPrime = new boolean[m + 1];
Arrays.fill(isPrime, true);
isPrime[0] = false;
isPrime[1] = false;
for (long p = 2; p * p <= m; p++) {
    if (isPrime[(int) p]) {
        for (long j = p * p; j <= m; j += p) isPrime[(int) j] = false;
    }
}
int[] cnt = new int[m + 1];
for (int x = 1; x <= m; x++) cnt[x] = cnt[x - 1] + (isPrime[x] ? 1 : 0);
// each player: append cnt[n] to a StringBuilder
```

Java me naya `boolean[]` poora `false` hota hai, to pehle use `true` se bharte hain. 10^5 jawab ke saath har ek ko `System.out.println` se print karna slow hai; hum unhe `StringBuilder` me jodte hain aur ek baar print karte hain.

## Code likho

Agar sieve aur prefix count saaf hain, to ye hissa chhota hai. Pehle sanity checks:

- Kya sieve se pehle 0 aur 1 not prime mark hain?
- Kya bahar ka loop `p * p > m` par rukta hai, aur kya square 64 bits me nikalta hai?
- Kya kaatna `p * p` se shuru hota hai, `p` se nahi (jo khud `p` ko kaat deta)?
- Kya `cnt[x]` me khud `x` shaamil hai, aur kya jawab `cnt[n]` hai?
- Kya hum **sabse bade** `n` tak sieve karte hain, pehle ya aakhri tak nahi?
- Kya hum saare jawab ek saath print karte hain (10^5 lines ke liye fast output)?

Dhyaan do ki `p · p` ki jagah `p` se kaatna sirf slow nahi hai: `j = p` khud prime `p` ko kaat deta. `2 · p` se kaatna sahi hai par faltu kaam karta hai.

Ye ek "blank file" problem hai: starter me sirf khaali `main` hai. Padhna, sieve, gintiyan aur print, sab tum khud likhte ho.

[[code-tabs]]

Saare 5 programs pehle har number padhte hain, taaki unhe `m`, sabse bada `n`, pata ho. Wo square check ke saath `m` tak sieve karte hain, `cnt` banaate hain, aur har player ke liye order me `cnt[n]` print karte hain. Python slice assignment se kaatta hai, `is_prime[p * p::p] = [0] * k`, jo interpreter ke andar C me chalta hai aur Python loop se bahut tez hai; 10^6 tak poori sieve lagbhag 0.2 seconds leti hai. JavaScript `Uint8Array` use karta hai. C arrays ko `static` rakhta hai, kyunki stack par 10^6 numbers use overflow kar sakte hain.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur dekhte hain sieve kaise kaatti hai, phir queries kaise lookup karti hain.

[[visual:prime-count-dry-run]]

`m = 30` par sirf 3 primes, 2, 3 aur 5, kuch kaatte hain, kyunki agla prime 7 ka `7 · 7 = 49 > 30` hai. Uske baad har player `cnt` me 1 lookup hai.

**Time complexity:** O(M log log M + q), jahan `M` sabse bada `n` hai. Sieve lagbhag `M · log log M` kadam hai, prefix count `M` kadam, aur queries `q` kadam. `M = 10^6` aur `q = 10^5` ke liye kul kuch million kadam, jabki brute force ko lagbhag 10^11 numbers test karne padte.

**Space complexity:** `isPrime` aur `cnt` ke liye O(M): `M = 10^6` par flags ke liye lagbhag 1 MB aur gintiyon ke liye 4 MB.

Yahan 10^6 kyun, 10^7 kyun nahi? C++ me 10^7 tak sieve aasaan hai (flags ke 10 MB, lagbhag 0.1 seconds). Python me sieve slices ke saath abhi bhi tez hai, par prefix count 10^7 kadam ka saada loop aur 10^7 numbers ki list hai, jo kai seconds aur sau MB lega. Hum `n ≤ 10^6` rakhte hain taaki har bhasha aaram se fit ho. Agar kabhi Python me 10^7 chahiye, to gintiyan `array` me rakho ya poori prefix list se bacho.

Dilchasp observations:

- **Jab queries kaam share karein to precompute karo.** Saare players 1 se 10^6 tak ke same numbers ke baare me poochhte hain, to 1 table sabka jawab deti hai.
- **Kaatna test karne se behtar hai.** Sieve kabhi divide nahi karti; har prime sirf apne multiples par kadam rakhta hai.
- **`p · p` se shuru, `√m` par ruko.** Dono ek hi baat se aate hain: composite `x` ka ek prime factor zyada se zyada `√x` hai.
- **`p · p` wahi jagah hai jahan 32 bits toot te hain.** Jo bhi loop 10^6 tak ke number ka square leta hai use 64 bits chahiye, ya ek guard jo use pehle rok de.
- **Prefix count "1..n me kitne" ko 1 lookup bana deta hai,** jaise prefix sums "1..n ka jod" ko 1 lookup banaate hain.

Humne kaise test kiya:

- Brute force, ek saada sieve aur har player ke liye nayi ginti, ne har chhota test check kiya.
- `n = 1` wale tests 1 ko prime chhodna pakadte hain.
- Jin tests me bahut `n` prime hain, aur jode `p` aur `p - 1`, wo khiska prefix pakadte hain jo `n` se neeche ke primes ginta hai.
- Kam se kam 46349 wale `n` ke tests 32-bit `p * p` ko overflow karwa kar crash karwaate hain.
- 10^6 ke paas 10^5 players wale tests har player par trial division ko ghanton chalwaate hain.
- 25 aur 49 jaise primes ke squares check karte hain ki kaatna theek `p · p` se shuru hota hai.

Aam galtiyan:

- 1 ko prime marked chhodna.
- `cnt[n - 1]` padhna, ya prefix 1 se khiska kar banana, aur `n` prime ho to use chhodna.
- 10^6 tak ke `p` ke saath `p * p` ko `int` me nikaalna.
- Kaatna `p` se shuru karna, jo khud prime ko kaat deta hai.
- Sabse bade ke bajaay pehli ya aakhri query tak sieve karna.
- 10^5 lines ek ek karke slow output se print karna.

Is chapter ke related problems: `spf-factor-lines` (wahi sieve, par har number ka sabse chhota prime factor store karke, jaldi factorize karne ke liye), `divisor-count-and-sum` (har `d` ke multiples par chalo, sirf primes ke nahi), `prime-gap-largest` (sieve, phir lagaatar primes par ek scan), aur `segmented-prime-count` (10^6 se bahut aage ki ek khidki me primes gino).

Interview follow-ups:

- **Agar `n` 10^7 ho sakta hai aur memory tight hai?** `vector<bool>` ya bitset use karo (ek byte me 8 numbers), aur sirf odd numbers sieve karo, jo use phir aadha kar deta hai.
- **Agar har query `1..n` ke bajaay ek range `[l, r]` ho?** Jawab `cnt[r] - cnt[l - 1]` hai, range sums wala hi prefix idea.
- **Agar `n` 10^12 tak ho sakta hai?** 10^12 tak table namumkin hai. Ek chhoti khidki `[L, R]` ke liye sirf us khidki ko `√R` tak ke primes se sieve karo; ye `segmented-prime-count` hai.
- **Kya sieve theek O(M) me chal sakti hai?** Haan, linear sieve har composite ko theek ek baar, uske sabse chhote prime factor se, kaatti hai. Practice me 10^6 par saadi sieve utni hi tez hai.
- **Agar queries online aayein, ek ek karke, aur tum sab pehle na padh sako?** Pehli query se pehle batayi gayi limit, 10^6, tak sieve kar lo.

**Revision card:** 0 aur 1 not prime mark karo; har `p` jiske liye `p · p ≤ m` aur abhi marked hai, `p · p, p · p + p, ...` kaato; `cnt[x] = cnt[x - 1] + isPrime[x]`; jawab `cnt[n]`; 64-bit square; O(M log log M + q).

**Jab bahut saari queries ek hi chhoti duniya ke baare me poochhein, to unhe ek ek karke hal karna band karo: sieve se table ek baar banao, aur prefix count ko har query ka jawab 1 kadam me dene do.**

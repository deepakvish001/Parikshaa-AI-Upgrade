## Samasya

**`n` (10^9 tak) diya hai, use `n = a + b` me baanto jahan `1 ≤ a ≤ b`, taaki 0 ke baad wo pehli beat jahan dono tolis naya round shuru karein, yaani wo sabse chhota positive number jo `a` aur `b` dono ka multiple ho, jitna ho sake chhota ho. Wo beat, `a` aur `b` print karo. `n` ki 1000 tak values hain.**

```
Input:
4
10
9
7
15

Output:
5 5 5
6 3 6
6 1 6
10 5 10
```

9 drummers ke liye baantwara 3 + 6 beat 6 par milta hai: toli A rounds 0, 3, 6 par shuru karti hai, aur toli B 0, 6 par. 9 ka koi aur baantwara itni jaldi nahi milta.

## Samasya samjho

Kahani ek jaani-maani cheez chhupaati hai. Toli A `a` ke har multiple par round shuru karti hai, toli B `b` ke har multiple par. Jin beats par dono saath shuru karti hain wo `a` aur `b` ke common multiples hain, aur 0 ke baad pehla **least common multiple** hai, `lcm(a, b)`. To task, saade maths me, ye hai:

**`1 ≤ a ≤ b` wale saare `a + b = n` me se `lcm(a, b)` ko jitna ho sake chhota banao.**

Pakka karte hain ki hum ise haath se nikaal sakte hain. `lcm(a, b) = a · b / gcd(a, b)`, jahan `gcd` greatest common divisor hai. `a = 3, b = 6` ke liye: `gcd = 3`, to `lcm = 18 / 3 = 6`. `a = 4, b = 5` ke liye: `gcd = 1`, to `lcm = 20`. Dekho ye kitne alag hain, jabki dono baantware "beech me" hain. `gcd` bahut maayne rakhta hai.

Hum ise seedha kahani se bhi check kar sakte hain. `a = 3, b = 6` ke liye toli A beats 3, 6, 9, 12 par rounds shuru karti hai aur toli B beats 6, 12 par. Pehli shared beat 6 hai. `a = 4, b = 5` ke liye toli A 4, 8, 12, 16, 20 par shuru karti hai aur toli B 5, 10, 15, 20 par. Pehli shared beat 20 hai. Multiples likhna dheema hai, par chhote numbers par formula check karne ka bharosemand tareeka hai, aur ye dikhata hai ki shared factor kyun madad karta hai: jab `a` aur `b` ek factor share karte hain, unke multiples jaldi milte hain.

Details jo output tay karti hain:

- **`a ≤ b`.** Hum chhoti toli pehle print karte hain. To `a` 1 se `n / 2` tak chalta hai.
- **Tie sabse chhote `a` ko jaata hai.** Hum dekhenge ki tie asal me kabhi hota hi nahi, par niyam output ko phir bhi unique banata hai.
- **Hum 3 numbers print karte hain:** beat, phir `a`, phir `b`.
- **Har festival alag hai.** 1 input me 1000 tak.

Hal ka dhaancha, hal jaanne se pehle:

```
for each n: find the best a -> b = n - a -> print lcm(a, b), a, b
```

### Input ke baare me sawaal

- Kitne festivals? **1000 tak.**
- `n` kitna bada? **2 se 10^9 tak.** To 1 se `n / 2` tak har `a` par loop 1 festival ke liye 5 · 10^8 kadam tak hai. Ye pehle hi bahut dheema hai, aur 1000 festivals ho sakte hain.
- Kya `n` prime ho sakta hai? **Haan,** aur 10^9 ke paas ke primes kai tareekon ke liye sabse dheema case hain.

### Output ke baare me sawaal

- Beat kitni badi hai? **Zyada se zyada `n - 1`,** kyunki baantwara `1 + (n - 1)` hamesha beat `n - 1` par milta hai. To jawab `int` me aata hai.
- Par raaste me jo numbers compute kar sakte hain wo kitne bade hain? **`a · b` lagbhag `(n / 2)^2 = 2.5 · 10^17` ho sakta hai.** Agar koi formula `a` ko `b` se guna karta hai, to use 64 bits chahiye.
- Kya jawab unique hai? **Haan,** `a ≤ b` aur tie ke niyam ke saath.

> **Note:** Chhote jawab ka matlab chhoti beech ki values nahi. Yahan jawab 10^9 se neeche hai, par formula `a · b / gcd(a, b)` me `a · b` 10^17 paar kar sakta hai. Jo bhi guna likho uska size check karo, sirf print hone wale ka nahi.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Statement kisi technique ka naam nahi leta. Clues: **"`a` aur `b` dono ka multiple"** ek lcm hai, aur lcm gcd se banta hai. **`a + b = n`** 2 numbers ko `n` se baandhta hai, to `a` aur `b` ka koi bhi common factor `n` ka bhi factor hai. Aur **1000 cases ke saath 10^9 tak ka `n`** kehta hai: har case par lagbhag `sqrt(n)` kaam theek hai, `n` kaam nahi. Factors aur `sqrt(n)` S4 ke number theory basics chapter ki taraf ishaara karte hain: smallest prime factor, `sqrt(n)` tak trial division, aur use tez banane ke liye sieve.

Chalo pehle examples nikaalte hain.

**Example 1:** `n = 9` → `6 3 6`.

**Kyun ye example?** 9 odd hai par prime nahi. Sabse accha baantwara, 3 + 6, 9 ka factor 3 use karta hai. Jo hal sirf "even: aadhe, odd: 1 aur baaki" jaanta hai wo yahan `8 1 8` print karta hai.

**Example 2:** `n = 15` → `10 5 10`.

**Kyun ye example?** 15 ke 2 prime factors hain, 3 aur 5. Sabse accha `a` 5 hai, 3 nahi. To "sabse chhote factor ko `a` banao" galat hai; hume `n` ko sabse chhote factor se bhaag dena hai.

**Example 3:** `n = 7` → `6 1 6`.

**Kyun ye example?** 7 prime hai. Har baantware me `gcd(a, b) = 1`, to lcm `a · b` hai, jo `a = 1` par sabse chhota hai. Prime `n` factor khoj ka bhi sabse dheema case hai: koi factor kabhi milta hi nahi.

Chalo index 0 se shuru karke `n = 9` aur `n = 15` ke har baantware ko gcd aur lcm ke saath likhte hain.

`n = 9` ke liye:

- `1 + 8`: gcd 1, lcm 8.
- `2 + 7`: gcd 1, lcm 14.
- `3 + 6`: gcd 3, lcm 6.
- `4 + 5`: gcd 1, lcm 20.

`n = 15` ke liye:

- `1 + 14`: gcd 1, lcm 14.
- `2 + 13`: gcd 1, lcm 26.
- `3 + 12`: gcd 3, lcm 12.
- `4 + 11`: gcd 1, lcm 44.
- `5 + 10`: gcd 5, lcm 10.
- `6 + 9`: gcd 3, lcm 18.
- `7 + 8`: gcd 1, lcm 56.

Jeetne waale dekho: `3 + 6` aur `5 + 10`. Dono me **`a` `b` ko divide karta hai**, to lcm bas `b` hai. Aur `a` `n / 2` tak ka sabse bada number hai jo `n` ko divide karta hai: 9 ke liye 3, 15 ke liye 5.

Observations:

- **`a` aur `b` ka koi bhi common factor `n` ko divide karta hai,** kyunki `n = a + b`. To `gcd(a, b)` hamesha `n` ka divisor hai.
- **Agar `a` `n` ko divide karta hai, to `a` `b = n - a` ko divide karta hai.** Tab `lcm(a, b) = b = n - a`. `a` jitna bada, ye beat utni chhoti.
- **Agar `a` `b` ko divide nahi karta, to lcm `b` ka aisa multiple hai jo `b` khud nahi, to wo kam se kam `2b` hai.** Aur `b ≥ n / 2`, to `2b ≥ n`. Aisa baantwara beat `n` ya baad me milta hai.
- **Divisor wala baantwara hamesha beat `n` se pehle milta hai.** Uski beat `n - a ≤ n - 1` hai. To divisor wale baantware hamesha jeette hain, aur unme sabse bada `a` jeetta hai.
- **`n` ka sabse bada divisor `a ≤ n / 2` hai `n / p`, jahan `p` `n` ka smallest prime factor hai.** Sabse chhote factor se bhaag dene par sabse bada proper divisor milta hai. Agar `n` prime hai, to `n` se neeche uska akela divisor 1 hai.

To jawab hai: **`a = n / p`, `b = n - n / p`, beat `= b`.** `n = 9` ke liye: `p = 3`, `a = 3`, `b = 6`. `n = 15` ke liye: `p = 3`, `a = 5`, `b = 10`. `n = 7` ke liye: `p = 7`, `a = 1`, `b = 6`. `n = 10` ke liye: `p = 2`, `a = 5`, `b = 5`, aur `5` `5` ko divide karta hai, beat 5.

### Brute force

Seedha tareeka har baantwara aazmata hai.

```
for each n:
    best = infinity
    for a = 1 to n / 2:
        b = n - a
        beat = a / gcd(a, b) * b
        if beat < best: best = beat, bestA = a
    print best, bestA, n - bestA
```

Ye saaf taur par sahi hai: har allowed baantware ki pehli common beat nikaalta hai aur sabse jaldi wali rakhta hai. `<` use karne se tie par sabse chhota `a` rehta hai, kyunki `a` badhta jaata hai.

Kram `a / gcd(a, b) * b` dekho. Pehle bhaag dene se value zyada se zyada lcm jitni rehti hai, to kabhi overflow nahi hota. Kitaabi kram `a * b / gcd(a, b)` pehle `a · b` nikaalta hai, jo 2.5 · 10^17 ho sakta hai, to C++ ya Java me use `long long` ya `long` chahiye.

Ye kitna dheema hai? 1 festival ke liye ye `n / 2` gcd calls karta hai, aur 10^9 ke paas ke numbers ke liye har gcd lagbhag 40 kadam tak leta hai. `n = 10^9` ke saath ye 5 · 10^8 gcd calls hain, C++ me kai seconds. Humne ek akele `n = 10^8` ke liye lagbhag 5.7 seconds naape, to 10^9 ke paas ka `n` kareeb ek minute leta hai, aur hamare tests me 1 input me aise 1000 festivals hain. Limit 1 second hai. Chhote `n` par brute force accha checker hai; ye hamara `brute.py` hai.

### Better

Observations batate hain ki hume sirf 1 number chahiye: `n` ka smallest prime factor `p`. Ise dhoondhne ka kitaabi tareeka **trial division** hai: `d = 2, 3, 4, ...` aazmao, aur pehle `d` par ruko jo `n` ko divide kare. Agar `d · d ≤ n` wala koi `d` `n` ko divide nahi karta, to `n` prime hai.

Hum `sqrt(n)` par kyun ruk sakte hain? Agar `n` ka factor `d` hai, to uska factor `n / d` bhi hai, aur un 2 me se ek zyada se zyada `sqrt(n)` hai. To agar `n` composite hai, uska sabse chhota factor zyada se zyada `sqrt(n)` hai. `n = 10^9` ke liye `sqrt(n)` lagbhag 31623 hai.

Chalo rukne ka niyam 2 numbers par check karte hain. `n = 91 = 7 · 13` ke liye: `d = 2, 3, 4, 5, 6` fail, `d = 7` divide karta hai, to `p = 7` aur baantwara `13 + 78` hai, beat 78. Hum 7 par ruk gaye, `sqrt(91) ≈ 9.5` se kaafi pehle. `n = 97` ke liye: `d` 2 se 9 tak chalta hai, kyunki `10 · 10 = 100 > 97`, aur kuch divide nahi karta, to 97 prime hai aur baantwara `1 + 96` hai. Hume `d` ko 96 tak kabhi aazmana nahi pada.

Sabse bure case (10^9 ke paas ek prime) me ye har festival par lagbhag 31623 kadam hain, aur 1000 festivals lagbhag 3 · 10^7 kadam dete hain. C++ aur Java me theek, par Python me bhaari, jahan 3 · 10^7 loop kadam kai seconds lete hain. Aur un kadmon me se zyaadatar bekaar hain: `d = 2` fail hone ke baad har even `d` bhi fail hi hoga, aur `d = 3` fail hone ke baad 3 ka har multiple bhi.

### Optimal

Bekaar kadam hum **sieve** se hataate hain: 31623 tak ke primes ki list ek baar banao (wo 3401 hain), aur sirf primes se bhaag do. `n` ka sabse chhota factor hamesha prime hota hai, to koi factor nahi chhootta. Ye har festival par zyada se zyada 3401 divisions hain, kul lagbhag 3.4 · 10^6, saade trial division se lagbhag 9 guna kam. Sieve khud lagbhag 31623 · log log 31623 kadam leta hai, 10^5 se kam, poore input ke liye ek baar.

Chalo pehle sample ko is tareeke se chalaate hain:

- `n = 10`: `q = 2` aazmao: `10 % 2 = 0`, to `p = 2`. `a = 10 / 2 = 5`, `b = 5`. Beat 5.
- `n = 9`: `q = 2` fail, `q = 3`: `9 % 3 = 0`, to `p = 3`. `a = 3`, `b = 6`. Beat 6.
- `n = 7`: `q = 2`: `2 · 2 = 4 ≤ 7`, fail. `q = 3`: `3 · 3 = 9 > 7`, ruko. Koi factor nahi, to `p = 7`. `a = 1`, `b = 6`. Beat 6.
- `n = 15`: `q = 2` fail, `q = 3` divide karta hai, `p = 3`. `a = 5`, `b = 10`. Beat 10.

Hum `5 5 5`, `6 3 6`, `6 1 6` aur `10 5 10` print karte hain, expected output.

**Ye sahi kyun hai?** Maan lo `p` `n` ka smallest prime factor hai aur `A = n / p`. Baantware `A + (n - A)` me `A` `n - A` ko divide karta hai (kyunki `n - A = A · (p - 1)`), to uski beat `n - A ≤ n - 1` hai. Jis baantware me `a` `n` ko divide karta hai uski beat `n - a` hai, aur `a ≤ A` kyunki `A` `n` se chhota `n` ka sabse bada divisor hai; to uski beat kam se kam `n - A` hai, barabari sirf `a = A` par. Jis baantware me `a` `n` ko divide nahi karta, usme `a` `b` ko bhi divide nahi karta, to uski beat `b` ke alawa `b` ka koi multiple hai, kam se kam `2b ≥ n > n - A`. To `A` akeli sabse jaldi beat deta hai, aur tie ke niyam ki kabhi zaroorat nahi padti.

Ab lubhaane wale galat mod.

Pehla hai 2 aasaan cases se andaaza lagana. Even `n`: aadhe, beat `n / 2`. Prime `n`: `1 + (n - 1)`, beat `n - 1`. Har odd `n` ko doosra case maan lena lubhaata hai. Samples 10 aur 7 par ye chalta hai. **Par ye galat jawab deta hai!** `n = 9` ke liye ye `8 1 8` print karta hai, jabki `3 + 6` beat 6 par milta hai. Odd numbers ke bhi factors ho sakte hain. Seekh: jab tumhare niyam ke 2 cases hon, to aise numbers dhoondho jo kisi me na aayein.

Doosra galat mod galat divisor hai. Ye dekh kar ki sabse accha `a` `n` ko divide karta hai, learner `a = p` leta hai, khud sabse chhota factor. 9 ke liye ye sahi nikalta hai (`p = 3 = 9 / 3`). 15 ke liye ye `3 + 12` deta hai, beat 12, par `5 + 10` beat 10 par milta hai. Hume `a` jitna ho sake **bada** chahiye, to hum `n` ko sabse chhote factor se bhaag dete hain, jo `n` se neeche sabse bada divisor deta hai.

> **Note:** "`n` ka sabse bada proper divisor" aur "`n` bhaag uska smallest prime factor" ek hi number hain. Sabse chhota factor dhoondhna aasaan disha hai: wo chhota hai, to trial division use jaldi dhoondh leta hai.

Teesra galat mod loop ki seema hai. `while (d * d < n)` likha trial division `<=` jaisa hi dikhta hai, aur zyaadatar numbers par chalta hai. Par `n = p · p` ke liye akela chhota factor `p` hai jahan `p · p = n`, jise strict `<` kabhi nahi aazmata. `n = 49` ke liye loop 2 se 6 aazmata hai, kuch nahi paata, aur 49 ko prime maan leta hai: `42 7 42` ki jagah `48 1 48` print karta hai. Hamare tests me kai prime squares hain.

Chautha galat mod guna hai. Learner sahi baantwara dhoondhta hai, phir beat ko `int` me `a * b / gcd(a, b)` ki tarah print karta hai. `n = 100000` ke liye `a · b = 50000 · 50000 = 2.5 · 10^9`, pehle hi 2^31 - 1 ke paar, aur print hui beat bekaar hai. Kyunki `a` `b` ko divide karta hai, beat bas `b` hai; koi guna nahi chahiye.

**C++: ek baar sieve, phir primes se trial division.**

```cpp
const int LIM = 31623;
vector<bool> mark(LIM + 1, true);
mark[0] = mark[1] = false;
for (int i = 2; (long long)i * i <= LIM; i++)
    if (mark[i])
        for (int j = i * i; j <= LIM; j += i) mark[j] = false;
vector<int> primes;
for (int i = 2; i <= LIM; i++)
    if (mark[i]) primes.push_back(i);

long long p = n;
for (int q : primes) {
    if ((long long)q * q > n) break;
    if (n % q == 0) {
        p = q;
        break;
    }
}
long long a = n / p;
long long b = n - a;
cout << b << " " << a << " " << b << "\n";
```

Check `(long long)q * q > n` aadat se 64 bits me likha hai. `q ≤ 31623` ke saath guna waise bhi `int` me aata hai, par 10^18 tak ke `n` ke saath yahi loop ise maangta, aur cast ek factor par hona chahiye, result par nahi.

**Java: wahi.**

```java
final int LIM = 31623;
boolean[] composite = new boolean[LIM + 1];
int[] primes = new int[LIM];
int cnt = 0;
for (int i = 2; i <= LIM; i++) {
    if (composite[i]) continue;
    primes[cnt++] = i;
    for (long j = (long) i * i; j <= LIM; j += i) composite[(int) j] = true;
}

long p = n;
for (int k = 0; k < cnt; k++) {
    long q = primes[k];
    if (q * q > n) break;
    if (n % q == 0) {
        p = q;
        break;
    }
}
long a = n / p;
long b = n - a;
out.append(b).append(' ').append(a).append(' ').append(b).append('\n');
```

Sieve festivals padhne se pehle ek baar banta hai. Use loop ke andar banana 31623 kadam 1000 baar dohraata, jo phir bhi pass ho jaata, par bekaar kaam hai aur aasaani se bachne wali aadat.

## Code likho

Pehle sanity checks:

- Kya sieve ek baar banta hai, kam se kam `sqrt(10^9) ≈ 31623` tak?
- Kya trial division `q · q > n` par rukta hai, taaki `q · q = n` phir bhi aazmaya jaaye?
- Agar koi prime `n` ko divide nahi karta, kya `p = n` hai, jo `a = 1` deta hai?
- Kya `a = n / p` hai (bada divisor), `a = p` nahi?
- Kya print hui beat `b` hai, kahin bhi `int` guna ke bina?
- Kya output ka kram `beat a b` hai, `a ≤ b` ke saath?

Theek 31623 kyun? Kyunki `31622 · 31622 = 999950884` 10^9 se thoda neeche hai aur `31623 · 31623 = 1000014129` thoda upar. To har composite `n ≤ 10^9` ka ek prime factor zyada se zyada 31622 hai, aur 31623 tak ke primes ki list kaafi hai. Agar list bahut jaldi rukti, maan lo 30000 par, to 30000 aur 31622 ke beech ke 2 primes ka guna list me koi factor nahi paata aur galti se prime maana jaata. Loop ko `q · q > n` par bhi rukna chahiye, sirf list khatam hone par nahi, warna har prime `n` saare 3401 divisions leta, chahe `n` chhota ho.

[[code-tabs]]

Saare 5 programs sieve se 31623 tak ke primes banate hain, har `n` ka smallest prime factor sirf primes se bhaag karke dhoondhte hain, aur `b`, `a` aur `b` print karte hain. Beat `b` ke barabar hai kyunki `a` `b` ko divide karta hai, to koi program `a` ko `b` se guna nahi karta. Java aur Python output jama karke ek baar print karte hain. JavaScript numbers 10^9 se bahut aage tak exact hain, to wahan saade numbers theek hain.

## Jaancho aur seekho

Chalo code ko pehle sample par chalaate hain aur dekhte hain ki har festival apna sabse chhota factor kaise dhoondhta hai.

[[visual:dhol-split-dry-run]]

10 ko 2 milta hai, 9 aur 15 ko 3, aur 7 ko kuch nahi, to wo prime hai. Har baar toli A ko `n / p` drummers milte hain aur beat toli B ka size hai.

**Time complexity:** sieve ek baar lagbhag O(L log log L) leta hai, `L = 31623` ke saath. Phir har festival zyada se zyada 3401 divisions leta hai, 31623 tak ke primes ki ginti, jo O(sqrt(n) / log n) hai. 1000 festivals ke liye ye lagbhag 3.4 · 10^6 kadam hain. Brute force ko 10^9 ke paas ke **har** festival ke liye lagbhag 5 · 10^8 gcd calls chahiye.

**Space complexity:** sieve aur primes ki list ke liye O(L).

Dilchasp observations:

- **`a + b = n` `a` aur `b` ke har common factor ko `n` ka factor banata hai.** Jod gcds ko total se baandhte hain.
- **Jis baantware me `a` `b` ko divide karta hai wo beat `n` se pehle milta hai; koi aur baantwara beat `n` ya baad me.** Wo ek asamaanta, `lcm ≥ 2b ≥ n`, poori problem suljha deti hai.
- **Sabse bada proper divisor `n` bhaag smallest prime factor hai.** Chhota factor dhoondho, bada nahi.
- **Sieve tab faayda deta hai jab kai numbers same chhote primes se bhaag hote hain.** Yahan 1000 festivals 3401 primes ki 1 list share karte hain, jo ek millisecond se bhi kam me banti hai.
- **Trial division ke liye primes sabse bura case hain,** aur galat seema ke liye prime squares sabse bura case.
- **Jawab chhota hai, par kitaabi lcm formula nahi.** `a · b` 10^17 paar kar sakta hai.

Humne kaise test kiya:

- Tests likhne se pehle humne ek chhota stress test chalaya, S4 ke stress testing chapter wali aadat: formula `a = n / p` ko har-baantwara brute force ke saath 2 se 5999 tak ke har `n` par. Saare 5998 jawab mile, jisne ye bhi pakka kiya ki tie kabhi nahi hota. Saboot stress test se behtar hai, par stress test chhed wale saboot ko pakadne ka sabse tez tareeka hai.
- Brute force ne, gcd ke saath har baantwara aazma kar, har chhota test check kiya.
- Odd composite numbers, jaise 9, 25, 35 aur 91, "even ya 1" pakadte hain.
- 2 alag prime factors wale numbers, jaise 15 aur 77, `a = n / p` ki jagah `a = p` pakadte hain.
- Prime squares, 49 se lekar 31623 ke paas ke primes ke squares tak, `d · d < n` pakadte hain.
- 10^9 ke paas ke 1000 primes trial division se poora kaam karwaate hain, aur har-baantwara loop ko minutes tak chalaate hain.
- 10^9 ke paas ke even `n` aur `n = 100000` `a · b` ko 2^31 - 1 ke paar le jaate hain, jo `int` guna pakadta hai.

Aam galtiyan:

- **Sirf 2 cases, even aur prime.** Odd composites bhi hote hain.
- **`a = n / p` ki jagah `a = p`.** Hume `n` se neeche sabse bada divisor chahiye.
- **`d * d <= n` ki jagah `d * d < n`.** Loop ki seema me off-by-one jo prime squares chhod deta hai, stage ki off-by-one-in-a-window galti ka hi parivaar.
- **`a * b` 32 bits me.** Stage ki 10 galtiyon ki list wali overflow galti. Is problem me beat `b` hai, to koi guna chahiye hi nahi; kahin aur, 64 bits me `a / gcd(a, b) * b` use karo.
- **Sieve ko festivals wale loop ke andar banana.** Yahan chalta hai, par wahi kaam 1000 baar dohraata hai.
- **C++ me `(long long)(q * q)`.** Cast tab aata hai jab bade `q` ke liye `int` guna pehle hi overflow ho chuka. Factor par cast karo: `(long long)q * q`. Ye stage ki list ki `(long) a * b` placement galti hai.

Ye problem S4 ke number theory basics chapter ka smallest-prime-factor idea aur sieve use karti hai, usi chapter ke gcd aur lcm facts ke saath.

Is ladder ki related problems: `double-triple-equal-scores` (ek aur problem jahan numbers ke prime factors sab tay karte hain), `same-parity-coach-split` (ek aur "`n` ko hisson me baanto" task, lcm ki jagah parity niyam ke saath), aur `and-beats-xor-pairs`.

Interview follow-ups:

- **Agar `n` 10^18 tak hota?** 10^9 tak trial division bahut dheema hai. Tez primality test (Miller-Rabin) aur sabse chhota factor dhoondhne ke liye Pollard's rho use karo, ya dhyaan do ki tumhe sirf sabse chhota factor chahiye, jo 10^6 tak trial division se mil sakta hai aur phir tay karo ki baaki prime hai ya nahi.
- **Agar sabse der wali pehli common beat chahiye hoti?** Wo sabse bada `lcm(a, b)` hai, jo `n / 2` ke jitna ho sake paas ke coprime `a` aur `b` se aata hai: odd `n` ke liye `(n - 1) / 2` aur `(n + 1) / 2`; even `n` ke liye `n / 2 - 1` aur `n / 2 + 1` check karo, ya agla coprime jodha.
- **Agar `gcd(a, b)` ko jitna ho sake bada banana hota?** gcd `n` ko divide karta hai aur zyada se zyada `a ≤ n / 2` hai, to wo zyada se zyada sabse bada proper divisor `n / p` hai. Hamara baantwara wahan pahunchta hai, kyunki `gcd(n / p, n - n / p) = n / p`. Wahi baantwara dono sawaalon ka jawab hai.
- **Agar 10^7 tak ke `n` ke saath 10^6 festivals hote?** 10^7 tak ke har number ka smallest prime factor ek baar sieve karo (ek spf array), aur har festival ka jawab O(1) me do.
- **Agar ye bhi print karna hota ki kitne baantware sabse acchi beat share karte hain?** Hamara saboot dikhata hai ki wo hamesha theek 1 hai.

**Revision card:** sabse accha `a = n / p` jahan `p` `n` ka smallest prime factor; `b = n - a`; `a` `b` ko divide karta hai, to beat `b` hai; prime `n` `1` aur `n - 1` deta hai; 31623 tak primes sieve karo aur `q · q > n` par ruko.

**Jab 2 numbers ka jod `n` hona chahiye, unke common factors `n` ke factors hain: smallest prime factor dhoondho, aur sabse accha baantwara usi se nikalta hai.**

## Samasya

**`q` puzzles me se har ek ke liye `a^b` modulo `1000000007` print karo, jahan `a ≤ 10^9` aur exponent `b` 100000 digits tak ki decimal string hai. Statement ke hisaab se `0^0 = 1`.**

```
Input:
3
2 10
3 205
5 0

Output:
1024
125313864
1
```

`2^10 = 1024` chhota hai, to wo khud apna remainder hai. `3^205` me 98 digits hain, aur 1000000007 se divide karne par uska remainder 125313864 hai. Kisi bhi number ki power 0 1 hai.

## Samasya samjho

Turant code par mat koodo. Binary exponentiation hum pehle se jaante hain: wo `e` ke **bits** dekhkar lagbhag `log2(e)` kadam me `a^e mod M` nikaalta hai. To yahan naya kya hai?

Exponent. Usme **100000 digits** ho sakte hain. 64-bit integer zyada se zyada 19 digits rakhta hai (uski limit lagbhag 9.2 · 10^18 hai). To `b` na `long long` me fit hota hai, na `long` me, na C++ ya Java ki kisi built-in cheez me. Hame `b` sirf **digits ki string** ki tarah milta hai, aur binary exponentiation ko uske bits chahiye, jo hamare paas nahi.

Is problem ka sawaal hai: **`a` ko aise exponent ki power kaise dein jise hum sirf digit-dar-digit padh sakte hain?**

Ab wo details jo output tay karti hain:

- **`b` 0 ho sakta hai.** Tab jawab 1 hai, har `a` ke liye, `a = 0` bhi.
- **`a` 0 ho sakta hai.** Tab har `b ≥ 1` ke liye jawab 0 hai.
- **`a` 1 ho sakta hai.** Tab har `b` ke liye jawab 1 hai.
- **`a` zyada se zyada 10^9 hai,** jo 1000000007 se neeche hai. To `a` 1000000007 ka multiple sirf tab hai jab `a = 0`. Ye yaad rakho; 2 methods me se 1 ke liye ye maayne rakhta hai.
- **Jawab 0..1000000006 me hai.**

Hal ka dhaancha, hal jaanne se pehle:

```
for each puzzle: r = 1 -> for each digit d of b, left to right: update r -> print r
```

### Input ke baare me sawaal

- Kitne puzzles? **1 se 10 tak.**
- `b` kitna lamba ho sakta hai? **100000 digits tak, aur saare puzzles milaakar zyada se zyada 100000 digits.**
- Kya `b` me leading zeros hain? **Nahi.** Exponent 0 akele digit `0` ki tarah likha jaata hai.
- `a` kitna bada? **0 se 10^9 tak.** Ye `int` me fit hota hai, par `a · a` nahi, to ise 64 bits me rakho.

### Output ke baare me sawaal

- Kya jawab 0 ho sakta hai? **Haan,** theek tab jab `a = 0` aur `b ≥ 1` (kyunki 1000000007 prime hai aur `a < 1000000007`).
- Kya jawab unique hai? **Haan.** Ye 1 tay whole number ka remainder hai.

Chhote sawaal, par ye plan tay karte hain: `b` ko string ki tarah padho, number ki tarah kabhi nahi, aur `a = 0` mat bhoolo.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `2 10`, `3 205`, `5 0` → `1024, 125313864, 1`.

**Kyun ye example?** Ye itna chhota hai ki haath se digit-dar-digit follow ho sake. `205` ke beech me 0 hai, jo check karta hai ki 0 digit bhi kaam karta hai. Aur `5 0` exponent 0 check karta hai.

**Example 2:** `2 1000000006`, `0 1000000006`, `0 0` → `1, 0, 1`.

**Kyun ye example?** Ye Fermat's little theorem ko kaam karte dikhata hai: `2^1000000006` 1 chhodta hai. Aur ye `a = 0` wala jaal dikhata hai: exponent wahi hai, par `0^1000000006 = 0`. Jo method bina dhyaan ke "exponent reduce" karta hai wo dono ke liye 1 print karta hai.

**Example 3:** exponent 10^24 ke saath `10`, aur 29 digits ke exponent ke saath `1` → `698347395, 1`.

**Kyun ye example?** Dono exponents 64-bit integer ke liye bahut lambe hain. Jo program `b` ko `long` ki tarah padhta hai wo yahan crash hota hai ya kachra padhta hai.

Chalo index 0 se shuru karte hain aur dekhte hain ki number apne digits se kaise banta hai. String `205` number 205 aise banti hai:

- `p = 0` se shuru karo.
- Digit 2: `p = 10 · 0 + 2 = 2`.
- Digit 0: `p = 10 · 2 + 0 = 20`.
- Digit 5: `p = 10 · 20 + 5 = 205`.

Ye **Horner's rule** hai: har naya digit `d` `p` ko `10p + d` bana deta hai. Ab yahi cheez numbers ki jagah powers ke saath karo. `r = a^p` rakho. Jab `p` `10p + d` banta hai, power ban jaati hai

```
a^(10p + d) = (a^p)^10 · a^d = r^10 · a^d
```

To `3^205` ke liye:

- `r = 3^0 = 1` se shuru karo.
- Digit 2: `r = 1^10 · 3^2 = 9`. Ye `3^2` hai.
- Digit 0: `r = 9^10 · 3^0 = 3^20 = 3486784401`, jo 486784380 chhodta hai.
- Digit 5: `r = (3^20)^10 · 3^5 = 3^205`, jo 125313864 chhodta hai.

Humne number 205 ko binary me kabhi nahi likha, aur integer ki tarah uski kabhi zaroorat nahi padi.

Observations:

- **Har digit 1 kadam hai.** Har kadam ko `r^10` aur `a^d` chahiye.
- **`a^d` ki sirf 10 sambhav values hain,** `d = 0..9` ke liye. Har puzzle par ek baar table bana sakte hain.
- **`r^10` ek chhoti power hai.** `r^10 = r^8 · r^2`: 3 baar square karke `r^2`, `r^4`, `r^8` lo, phir 1 aur multiplication.
- **Har value 1000000007 se neeche ka remainder hai,** to har product `M` se neeche ke 2 numbers ka hai.

### Brute force

Seedha tareeka jawab me `a` ko `b` baar guna karta hai:

```
r = 1
repeat b times:
    r = r * a mod M
print r
```

Ye saaf sahi hai, aur `b = 10` ke liye theek hai. Par `b` 100000 digits ka number ho sakta hai. Sirf 19 digits wala `b = 10^18` bhi **10^18 kadam** lega, 10^9 kadam per second par lagbhag 30 saal. 100000 digits ke saath kadamon ki ginti me bhi 100000 digits hain. Ye kabhi khatam nahi hoga.

`b` par binary exponentiation ka kya? Uske liye `b` binary me chahiye, lagbhag `100000 · 3.32 ≈ 332000` bits. Python string ko big integer me badal kar `pow(a, b, M)` call kar sakta hai, aur yahi hamara `brute.py` hai. C++ aur Java me aisa big integer built-in nahi, aur bahut lambi strings ke liye conversion khud dheema hai. To hame kuch aisa chahiye jo seedha decimal digits par kaam kare.

### Optimal

**Method 1: digits par Horner.** Ye upar ke haath ke run se seedha nikalta hai:

```
pw[d] = a^d mod M for d = 0..9
r = 1
for each digit d of b, from left to right:
    r = r^10 · pw[d] mod M
print r
```

**Ye sahi kyun hai?** Maan lo `p` ab tak padhe digits se bana number hai. Loop se pehle `p = 0` aur `r = 1 = a^0`. Har kadam `p` ko `10p + d` aur `r` ko `r^10 · a^d` banata hai, jo `a^(10p + d)` hai agar `r` `a^p` tha. To aakhri digit ke baad `p = b` aur `r = a^b` (mod `M`). Exponent 0 aur base 0 ko koi special case nahi chahiye: `b = "0"` ke liye loop `d = 0` ke saath ek baar chalta hai aur `1^10 · a^0 = 1` deta hai, `0^0 = 1` bhi. `a = 0` aur `b ≥ 1` ke liye pehla nonzero digit `pw[d] = 0` se guna karta hai, aur uske baad `r` 0 hi rehta hai.

**Kuch bhi overflow kyun nahi ho sakta?** `r` aur har `pw[d]` `M` se neeche hain. Squarings `r · r`, `r^2 · r^2`, `r^4 · r^4`, phir `r^8 · r^2`, phir `r^10 · pw[d]`, sab `M` se neeche ke 2 numbers ke products hain, to lagbhag 10^18 se neeche, 64 bits ke andar.

**Ye kitna tez hai?** Har digit ki keemat 3 squarings aur 2 multiplications hai, kul 5. 100000 digits ke liye ye **5 · 10^5 multiplications** hain, kuch milliseconds.

**Method 2: Fermat se exponent reduce karo.** Fermat's little theorem kehta hai: agar `M` prime hai aur `a` `M` ka multiple nahi, to `a^(M - 1)` 1 chhodta hai. To `a^(M - 1) = 1`, `a^(2(M - 1)) = 1`, aur aam taur par `a` ki powers **har `M - 1` kadam par dohraati hain**. Matlab `a^b` wahi remainder chhodta hai jo `a^(b mod (M - 1))`. Hum `e = b mod 1000000006` digit-dar-digit, usi Horner tareeke se, nikaal sakte hain:

```
e = 0
for each digit d of b: e = (e · 10 + d) mod (M - 1)
answer = power_mod(a, e)
```

Yahan `e · 10 + d` `10^10 + 10` se neeche hai, 64 bits me surakshit. Phir `e < 10^9 + 6` ke saath 1 binary exponentiation, lagbhag 30 kadam.

Par shart dekho: **`a` `M` ka multiple nahi hona chahiye.** `a = 0` ke liye Fermat kuch nahi kehta. `b = 1000000006` lo. Tab `e = 0`, aur `power_mod(0, 0) = 1`. **Par ye galat jawab deta hai!** `0^1000000006` 0 hai. Seekh: exponent reduction ke saath, `M` ke multiple wale base ko pehle sambhaalo. Yahan wo sirf `a = 0` hai (kyunki `a ≤ 10^9 < M`): agar `b` `"0"` hai to 1 print karo, warna 0. Hamara C program theek isi check ke saath Method 2 use karta hai; baaki 4 Method 1 use karte hain, jisme aisa koi jaal nahi.

Chalo dono methods Example 2 par chalaate hain, kyunki wahin ye alag hote hain.

- `2 1000000006`, Method 2: `e = 1000000006 mod 1000000006 = 0`, aur `2^0 = 1`. Fermat kehta hai asli jawab bhi 1 chhodta hai, to mel hai.
- `2 1000000006`, Method 1: 10 digits, `r = r^10 · 2^d` ke 10 kadam. Ye Fermat kabhi use nahi karta, aur phir bhi 1 par khatam hota hai. Ye accha check hai ki dono sahi hain.
- `0 1000000006`, Method 1: table hai `pw = 1, 0, 0, ..., 0`. Pehla digit 1 hai, to `r = 1^10 · pw[1] = 0`. Uske baad `r^10 = 0`, to `r` 0 rehta hai. Jawab 0 hai.
- `0 1000000006`, Method 2: check ke bina `e = 0` aur jawab 1 nikalta hai. Check ke saath `a = 0` aur `b` `"0"` nahi, to hum 0 print karte hain.
- `0 0`: Method 1 `d = 0` ke saath 1 kadam karta hai: `r = 1^10 · pw[0] = 1`. Check wala Method 2 `a = 0` aur `b = "0"` dekhta hai aur 1 print karta hai.

Powers har `M - 1` kadam par dohraati hi kyun hain? Ye raha chhota sa chitra. `M - 1` nonzero remainders `1, 2, ..., M - 1` lo aur har ek ko `a` se guna karo. Kyunki `M` prime hai aur `a` `M` ka multiple nahi, koi 2 products same remainder nahi chhodte, aur koi 0 nahi chhodta, to products wahi `M - 1` remainders hain naye kram me. Sabko guna karo: ek taraf `a^(M - 1)` guna `1..M - 1` ka product milta hai, doosri taraf sirf `1..M - 1` ka product. `1..M - 1` ka product `M` ka multiple nahi, to use kaat sakte hain, aur `a^(M - 1)` 1 chhodta hai. Yahi Fermat's little theorem hai, aur kaatne wale kadam par hi "`a` `M` ka multiple nahi" ki zaroorat padti hai.

> **Note:** Exponents modulo `M - 1` reduce hote hain, `M` nahi. Base modulo `M` me rehta hai; exponent ginta hai ki kitni baar guna karna hai, aur wo ginti `M - 1` ke period se dohraati hai (prime `M` aur `M` ka multiple na hone wale base ke liye).

Ab baaki lalchaane wale galat mod.

**`b` ko `M - 1` ki jagah modulo `M` reduce karna.** Ye natural lagta hai, "sab kuch mod `M`". `3^1000000007` aazmao. Fermat se `3^1000000006` 1 chhodta hai, to `3^1000000007` `3` chhodta hai. Exponent ko mod `M` reduce karne par `1000000007 mod 1000000007 = 0` milta hai, aur `3^0 = 1`. Galat. Base aur exponent ke kaam alag hain, isliye unke moduli alag hain.

**`b` ko `long` me padhna.** Java me `Long.parseLong` 20 ya zyada digits par exception phenkta hai; C++ me `stoll` throw karta hai, aur `cin >> long long` fail state set karta hai aur uski jagah sabse bada `long long` rakh deta hai. Fail na bhi ho, to number galat hoga. Seekh: jab statement kahe "100000 digits tak", to string padho.

**C++: digits par Horner, `a^d` ki table ke saath.**

```cpp
long long tenth_power(long long x) {
    long long x2 = x * x % MOD;
    long long x4 = x2 * x2 % MOD;
    long long x8 = x4 * x4 % MOD;
    return x8 * x2 % MOD;
}

// inside the loop over puzzles, with a already reduced mod MOD:
long long pw[10];
pw[0] = 1;
for (int d = 1; d < 10; d++) pw[d] = pw[d - 1] * a % MOD;
long long r = 1;
for (char ch : b) r = tenth_power(r) * pw[ch - '0'] % MOD;
cout << r << "\n";
```

**Java: wahi `long` aur `charAt` ke saath.**

```java
static long tenthPower(long x) {
    long x2 = x * x % MOD;
    long x4 = x2 * x2 % MOD;
    long x8 = x4 * x4 % MOD;
    return x8 * x2 % MOD;
}

// inside the loop over puzzles, with a already reduced mod MOD:
long[] pw = new long[10];
pw[0] = 1;
for (int d = 1; d < 10; d++) pw[d] = pw[d - 1] * a % MOD;
long r = 1;
for (int j = 0; j < b.length(); j++) r = tenthPower(r) * pw[b.charAt(j) - '0'] % MOD;
out.append(r).append('\n');
```

`ch - '0'` character `'7'` ko number 7 me badalta hai, kyunki digit characters character table me lagaatar hain.

## Code likho

Agar Horner's rule saaf hai, to ye hissa chhota hai. Pehle sanity checks:

- Kya `b` string ki tarah padha gaya hai, kabhi number me parse nahi hua?
- Kya `a` kisi product se pehle reduce hokar 64 bits me rakha gaya hai?
- Kya table me `a^0 = 1` se `a^9` tak hai?
- Kya `r^10` sach me 10th power hai: `x^8 · x^2`, `x^8 · x` nahi?
- Kya `b = "0"` 1 deta hai, aur `b ≥ 1` ke saath `a = 0` 0 deta hai?
- Agar exponent reduce karte ho, to kya wo mod `M - 1` hai, aur kya `a = 0` usse pehle sambhaala gaya hai?

[[code-tabs]]

Python, C++, Java aur JavaScript `a^0..a^9` ki table ke saath digits par Horner use karte hain. C Method 2 use karta hai: wo `b` ko digit-dar-digit mod 1000000006 reduce karta hai, `a = 0` pehle sambhaalta hai, aur 1 binary exponentiation se khatam karta hai. JavaScript `BigInt` use karta hai, kyunki 2 remainders ka product 2^53 paar karta hai. Python ka `pow(r, 10, MOD)` built-in modular power hai; uske aas-paas ka loop wahi method hai jo hum sikhaate hain.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur dekhte hain ki har digit `r` ko `r^10 · a^d` kaise banata hai.

[[visual:digit-power-dry-run]]

`2^10` ke liye digits 1 aur 0 dete hain 2, phir `2^10 = 1024`. `3^205` ke liye digits 2, 0 aur 5 dete hain `3^2`, `3^20` aur `3^205`. `5^0` ke liye akela digit 0 `r = 1` chhodta hai.

**Time complexity:** O(total digits): har digit par lagbhag 5 multiplications, to sabse bade input ke liye lagbhag 5 · 10^5. Method 2 bhi O(total digits) hai, plus har puzzle par O(log M). Brute force ko `b` multiplications chahiye, 100000 digits tak ka number.

**Space complexity:** Input string ke alawa O(1): 10 values ki table aur `r`.

Dilchasp observations:

- **Horner's rule powers ke liye bhi chalta hai.** Numbers par `p → 10p + d` banana powers par `r → r^10 · a^d` ban jaata hai.
- **Exponents modulo `M - 1` me rehte hain.** Prime `M` aur `M` ka multiple na hone wale `a` ke liye `a` ki powers har `M - 1` kadam par dohraati hain.
- **Base 0 exponent reduction tod deta hai.** Har `b ≥ 1` ke liye `0^b` 0 hai, `b mod (M - 1)` kuch bhi ho.
- **`0^0 = 1` Horner's method me apne aap aata hai,** kyunki table me `a^0 = 1` hai.
- **Digit-dar-digit reduction kabhi overflow nahi hota:** `e · 10 + d` `10^10 + 10` se neeche rehta hai.

Humne kaise test kiya:

- Python ke exact `pow(a, int(b), M)` ne har chhota test check kiya.
- 20 ya zyada digits ke exponents us program ko crash karte hain jo `b` ko `long` me parse karta hai.
- `k · (M - 1) + t` jaise exponents "mod `M` reduce" se alag power dilwaate hain.
- `a = 0` aur `M - 1` ke positive multiple wale `b` ke tests bina zero check wala exponent reduction pakadte hain.
- `b = 0`, `a = 0`, `a = 1` aur `a = 10^9` wale tests chhote cases check karte hain.
- Sabse bade tests me 100000 digits ka exponent hai, 1 puzzle me ya 10 me baanta hua.

Aam galtiyan:

- `b` ko `stoll`, `Long.parseLong` ya `cin >> long long` se parse karna.
- Exponent ko mod `M - 1` ki jagah mod `M` reduce karna.
- `a = 0` ke liye exponent reduction use karna.
- `r^10` ko `r^8 · r` ya koi aur galat chhoti power nikaalna.
- Jab `a` bada ho sakta ho, square karne se pehle `a` ko reduce karna bhoolna.
- `<cmath>` ka floating-point `pow` use karna.

Is chapter ke related problems: `mod-ledger-ops` (remainders ke basic niyam), `sum-of-squares-mod` (prime modulus ke neeche inverse se division), aur `power-tower-mod-prime` (aisa exponent jo khud ek power hai, `a^(b^c)`, usi zero wali saavdhaani ke saath mod `M - 1` reduce kiya gaya).

Interview follow-ups:

- **Agar base `a` bhi lambi decimal string ho to?** Use pehle digit-dar-digit mod `M` reduce karo: `a = (a · 10 + d) mod M`. Exponent ko `M - 1` chahiye, base ko `M`.
- **Agar `M` prime na ho to?** Fermat ka shortcut chala gaya, par Horner's method bina badlaav chalta hai, kyunki wo exponent kabhi reduce nahi karta. Ye use pasand karne ki ek wajah hai.
- **Agar `b` binary me diya ho to?** Tab seedha binary exponentiation bits ko upar se padhta hai: `r = r^2 · a^bit`. Ye base 2 ke saath Horner's rule hai.
- **Kya Horner's method aur tez ho sakta hai?** Ek saath kai digits process karo: `a^0..a^999` ki table ke saath, 3 digits ke har group ki keemat `r^1000` (lagbhag 10 squarings) aur 1 lookup hai. 10^5 digits par ye kam hi maayne rakhta hai.
- **Jab `M` bahut bada ho, 10^18 tak, to `a^b mod M` kya hai?** Tab 2 remainders ka har product 10^36 tak pahunch sakta hai. `__int128` ya doubling multiply chahiye, jaise `mulmod-big-modulus` me.

**Revision card:** `b` ko string ki tarah padho; `r = 1`; har digit `d` ke liye: `r = r^10 · a^d mod M`, `a^0..a^9` table me aur `r^10 = r^8 · r^2`; ya `e = b mod (M - 1)` digit-dar-digit phir fast power, `a = 0` pehle sambhaal kar; O(digits).

**Jab exponent rakhne ke liye bahut lamba ho, use number ki tarah padho: har digit `a^p` ko `(a^p)^10 · a^d` banata hai, aur agar exponent reduce karo to base 0 hi ek jaal hai.**

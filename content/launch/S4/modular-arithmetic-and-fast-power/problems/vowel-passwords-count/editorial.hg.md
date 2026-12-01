## Samasya

**Har lambai `n` (`10^18` tak) ke liye, `n` chhote letters ki un strings ko gino jinme kam se kam 1 vowel (`a`, `e`, `i`, `o`, `u`) ho, aur ginti mod `1000000007` print karo.**

```
Input:
3
1
2
7

Output:
5
235
230721593
```

1 letter ke saath allowed passwords 5 vowels hain. 2 letters ke saath kul `26 · 26 = 676` strings hain, aur unme se `21 · 21 = 441` me koi vowel nahi, to `676 - 441 = 235` allowed hain. 7 letters ke saath wahi idea deta hai `8031810176 - 1801088541 = 6230721635`, jo mod `1000000007` me `230721593` hai.

## Samasya samjho

Turant code par mat koodo. Pehle pakka karte hain ki hum gin kya rahe hain.

Password **theek `n` letters ki string** hai, har ek `a` se `z` tak, to har jagah 26 choices hain. Letters dohra sakte hain, aur kram maayne rakhta hai: `ab` aur `ba` alag passwords hain. Password **allowed** hai agar uske letters me se kam se kam 1 vowel ho. 5 vowels hain aur `26 - 5 = 21` consonants; statement kehta hai ki `y` consonant gina jaata hai.

To sawaal ye hai: **26 letters par lambai `n` ki kitni strings me 5 khaas letters me se kam se kam 1 hai?** Aur phir: uska mod `1000000007` wala remainder.

Remainder kyun? Kyunki ginti phat padti hai. `n = 7` par hi ye lagbhag `6 · 10^9` hai, 32-bit `int` ki kshamta se zyada. `n = 14` par ye `10^19` paar karti hai, kisi bhi 64-bit type se zyada. `n = 10^18` par ginti me lagbhag `1.4 · 10^18` digits hain; sirf use likhne me duniya ke saare kaagaz se zyada lagega. Ek fixed prime ka remainder har jawab ko `1000000007` se neeche rakhta hai, aur phir bhi 2 log check kar sakte hain ki unki ginti ek hai. Isiliye itne saare counting problems "mod `1000000007` print karo" par khatam hote hain: ye number asli jawab ka fingerprint hai, print karne layak chhota.

Wo details jo output tay karti hain:

- **`n` `10^18` ho sakta hai.** Hum passwords list nahi kar sakte, aur `n` baar loop bhi nahi chala sakte.
- **Jawab ek remainder hai.** Wo 0 aur `1000000006` ke beech hai. Wo 0 ho sakta hai, jabki asli ginti kabhi 0 nahi hoti.
- **Jawab negative nahi hona chahiye.** Zyada tar galat hal yahin fail hote hain, jaise hum dekhenge.
- **Modulus `1000000007` hai,** `10^9` se thoda upar ek prime.

Hal ka dhaancha, hal jaanne se pehle:

```
read q -> for each n: count with a vowel = (all) - (no vowel), mod M -> print
```

> **Note:** Counting problem me "kam se kam 1" ulta ginne ka mazboot ishaara hai. "Kam se kam 1 vowel" ki kai shaklein hain (1 vowel, 2 vowels, ..., `n` vowels, kisi bhi jagah), par "koi vowel nahi" ki sirf 1 shakal hai: har jagah consonant.

### Input ke baare me sawaal

- Kitne sawaal? **1 se 10^4 tak.**
- `n` kitna bada? **1 se 10^18 tak.** Iske liye 64-bit type chahiye: C++ me `long long`, Java me `long`.
- Kya `n` 0 ho sakta hai? **Nahi,** sabse chhota 1 hai.

### Output ke baare me sawaal

- Kya hamesha jawab hai? **Haan,** har sawaal ki 1 line.
- Kaunsi range? **0 se `1000000006` tak.**
- Kya wo negative ho sakta hai? **Nahi.** Mod `M` ka remainder hamesha range `0..M - 1` me print hota hai.

Chhote sawaal, par har ek code ke ek hisse ki taraf ishaara karta hai: 64-bit `n`, fast power, aur non-negative ghataav.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

**Example 1:** `n = 1` → `5`.

**Kyun ye example?** Ye sabse chhota case hai, aur hum har password list kar sakte hain: `a` se `z`, aur theek 5 vowels hain. Koi bhi formula yahan 5 dena chahiye.

**Example 2:** `n = 2` → `235`.

**Kyun ye example?** Hum abhi bhi haath se 2 alag tareekon se gin sakte hain, aur 2 tareekon ko milna chahiye. Ye formula check karta hai, sirf code nahi.

**Example 3:** `n = 7` → `230721593`.

**Kyun ye example?** Asli ginti `6230721635` `1000000007` se upar hai, to remainder maayne rakhta hai. Aur ye sabse chhota `n` hai jahan reduced values musibat karti hain: `26^7 mod M = 31810120` `21^7 mod M = 801088534` se chhota hai. Jo hal sign theek karna bhoolta hai wo yahan fail hota hai.

Chalo Example 2 par index 0 se shuru karte hain aur seedha ginte hain. 2-letter password me kam se kam 1 vowel hai agar:

- **dono letters vowels hain:** `5 · 5 = 25` passwords;
- **sirf pehla vowel hai:** `5 · 21 = 105`;
- **sirf doosra vowel hai:** `21 · 5 = 105`.

Ye 3 groups overlap nahi karte, to total `25 + 105 + 105 = 235` hai. Ye chalta hai, par dekho kya hua: hume **kitne** vowels aur **kahan** hain, is hisaab se todna pada. `n = 7` ke liye ginti ke hisaab se 7 cases hain, har ek me kai arrangements. `n = 10^18` ke liye seedha tareeka bekaar hai.

Ab ulta gino. Saari 2-letter strings: `26 · 26 = 676`. **Bina** vowel ki strings: har jagah consonant hona chahiye, `21 · 21 = 441`. Har string me ya to vowel hai ya nahi, to allowed wali `676 - 441 = 235` hain. Wahi jawab, 1 line me.

Observations:

- **Lambai `n` ki saari strings: `26^n`.** `n` jagahon me se har ek par 26 choices, baaki se aazaad.
- **Bina vowel ki strings: `21^n`.** Har jagah 21 choices.
- **Allowed passwords ki ginti = `26^n - 21^n`.** Ulti ginti kai cases ko 1 ghataav bana deti hai.
- **`n` `10^18` tak hai, to dono powers ko fast power chahiye.**

(Seedhi ginti galat nahi, bas lambi hai: vowels ki ginti `j` par jod lagaane se har `j` ke liye 1 se `n` tak `C(n, j) · 5^j · 21^(n - j)` milta hai, aur binomial theorem se wo jod theek `26^n - 21^n` hai. Ulti ginti in sab ke bina wahan pahunchti hai.)

### Brute force

Pehla chalne wala program 2 powers ko `n` baar multiply karke nikaalta hai:

```
t = 1, s = 1
repeat n times:
    t = t * 26 % M
    s = s * 21 % M
print (t - s + M) % M
```

Ye sahi hai, par har sawaal par `n` rounds karta hai. `n = 10^18` par ye `10^18` rounds hain, `10^9` rounds prati second par lagbhag 30 saal. Ye lagbhag `10^7` tak ke `n` ke liye theek hai, bas.

### Optimal

Hume `26^n mod M` aur `21^n mod M` tez chahiye. Ye hai **binary exponentiation**: base ko square karo aur exponent aadha karo, aur jab bhi exponent odd ho to result me base multiply karo.

```
power(base, e):
    result = 1
    base = base % M
    while e > 0:
        if e is odd: result = result * base % M
        base = base * base % M
        e = e / 2
    return result
```

Chalo `power(26, 7)` haath se chalaate hain. `7` binary me `111` hai, to har round base leta hai:

- `e = 7`, odd: `result = 1 · 26 = 26`. `base = 26 · 26 = 676`, `e = 3`.
- `e = 3`, odd: `result = 26 · 676 = 17576`. `base = 676 · 676 = 456976`, `e = 1`.
- `e = 1`, odd: `result = 17576 · 456976 = 8031810176 → 31810120`. Base ek baar aur square hota hai, aur `e = 0`.

To `26^7 mod M = 31810120`, 7 multiplications ki jagah 3 rounds me. Isi tarah `power(21, 7)` chalta hai `21`, phir `21 · 441 = 9261`, phir `9261 · 194481 = 1801088541 → 801088534`.

Aakhri product dekho: `8031810176`. Ye `2^31 = 2147483648` se upar hai, to 32-bit `int` me fit nahi hota, jabki dono factors hote the. Isiliye `result` aur `base` 64-bit hone chahiye, chahe modulus `int` me fit ho. Aur isiliye hum loop ke andar, har multiplication ke baad `% M` lete hain: agar ant tak rukte, to bade `n` ke liye `26^n` me kisi bhi computer ki kshamta se zyada digits hote.

`e = 10^18` ke liye loop lagbhag 60 baar chalta hai, kyunki `2^60` `10^18` se zyada hai. Har sawaal ko 2 powers chahiye, to lagbhag 120 rounds. `10^4` sawaalon ke liye kul lagbhag `1.2 · 10^6` rounds.

**Kuch overflow kyun nahi ho sakta?** `M = 1000000007` `2^30` se neeche hai. Loop ke andar `result` aur `base` hamesha remainders hain, to dono `M` se neeche hain. `M` se neeche ki 2 values ka product `M^2` se neeche hai, lagbhag `10^18`, jo `2^60` se neeche hai, signed 64-bit integer (lagbhag `9.22 · 10^18` tak) ke kaafi andar. Phir `% M` use wapas `M` se neeche le aata hai. Exponent `e` sirf aadha hota hai, kabhi multiply nahi, to wo bhi 64 bits me safe hai.

Ab ghataav. Chalo Example 3 chalaate hain, `n = 7`:

- `total = 26^7 mod M = 31810120`.
- `novowel = 21^7 mod M = 801088534`.
- `total - novowel = 31810120 - 801088534 = -769278414`.

Asli fark `26^7 - 21^7` positive hai, bilkul. Par har power ko alag reduce karne ke baad chhota dikhne wala remainder bade number ka ho sakta hai. Remainders ka fark **mod `M`** me ab bhi sahi hai, par wo 0 se neeche gir sakta hai.

Negative number ke saath `%` kya karta hai? Ye language par nirbhar hai:

- **Python** me `-769278414 % 1000000007` hai `230721593`. Python ka `%` hamesha divisor ke sign wala result deta hai, to wo kabhi negative nahi.
- **C, C++, Java aur JavaScript** me `-769278414 % 1000000007` hai `-769278414`. Inka `%` baayi taraf ka sign rakhta hai.

Fix jo har language me chalta hai: **aakhri `%` se pehle `M` jodo.**

```
ans = (total - novowel + M) % M
```

Kyunki dono values `0..M - 1` me hain, `total - novowel` `-(M - 1)..M - 1` me hai, to `total - novowel + M` `1..2M - 1` me hai: hamesha positive, aur `%` use `0..M - 1` me le aata hai. Example 3 ke liye: `-769278414 + 1000000007 = 230721593`, aur `230721593 % M` khud wahi hai. Java me `Math.floorMod(total - novowel, M)` bhi yahi karta hai.

**Ye sahi kyun hai?** `26^n` saari strings ginta hai, `21^n` bina vowel ki strings, aur allowed strings theek baaki wali hain, to ginti `26^n - 21^n` hai. Remainders ghataav ka saath dete hain: `(x - y) mod M = ((x mod M) - (y mod M)) mod M`, jab tak aakhri `mod` `0..M - 1` me le aaye. `+ M` ye pakka karta hai.

Ab lalchaane wale galat raaste.

Pehla upar wala hai: `+ M` ke bina `(total - novowel) % M`. Ye Examples 1 aur 2 paas karta hai, jahan kuch negative nahi hota. **Lekin ye galat jawab deta hai!** `n = 7` par C++ aur Java `-769278414` print karte hain. Modular counting me ye sabse aam bug hai, kyunki chhote tests ise kabhi nahi dikhaate. Seekh: **mod `M` me har ghataav ko `+ M` chahiye**, tab bhi jab tumhe yakeen ho ki asli value positive hai. Asli value positive ho sakti hai; reduced values ko ye nahi pata.

Doosra galat raasta hai modulus ko `1e9 + 7` likhna. C++ me `const long long MOD = 1e9 + 7;` sanyog se chal jaata hai, kyunki floating-point value `1000000007.0` exact integer me badal jaati hai. Python me `MOD = 1e9 + 7` ek float hai, aur jo bhi use chhoota hai wo float ban jaata hai. Float sirf lagbhag 16 significant digits rakhta hai, to `10^18` ke paas wala product apne aakhri digits kho deta hai, aur output bhi `235.0` jaisa dikhta hai. Seekh: **modulus ko integer `1000000007` likho**, har baar, har language me.

Teesra galat raasta hai galat set ghataana: `26^n - 5^n`. `5^n` un passwords ko ginta hai jo **sirf** vowels se bane hain. "Kam se kam 1 vowel" ka ulta hai "koi vowel hi nahi", jo `21^n` hai. Example 1 par check karo: `26 - 5 = 21` consonants ki ginti hai, theek wahi passwords jo allowed **nahi** hain. Sabse chhote case par 1-line ka check ise pakad leta hai.

> **Note:** Har ulte formula ko `n = 1` par test karo, jahan tum jawab list kar sakte ho. Yahan wo 5 hona chahiye, vowels. `26 - 21 = 5` paas; `26 - 5 = 21` turant fail.

Teesra sample prime `M` ke baare me kuch dikhata hai. `n = 1000000006 = M - 1` par `26^n` aur `21^n` dono remainder 1 chhodte hain. Ye hai **Fermat's little theorem**: prime `M` aur `M` se divide na hone wale `a` ke liye `a^(M - 1) ≡ 1 (mod M)`. To jawab `1 - 1 = 0` hai, jabki asli ginti ek bahut bada positive number hai. Aur `n = M` par powers wapas 26 aur 21 par hain, to jawab phir 5 hai. Remainder 0 ka matlab ginti 0 nahi.

**C++: fast power aur safe ghataav.**

```cpp
const long long MOD = 1000000007;
long long power_mod(long long base, long long e) {
    long long result = 1;
    base %= MOD;
    while (e > 0) {
        if (e % 2 == 1) result = result * base % MOD;
        base = base * base % MOD;
        e /= 2;
    }
    return result;
}
// in main, for each n:
long long ans = (power_mod(26, n) - power_mod(21, n) + MOD) % MOD;
```

Function ka naam `power_mod` hai, `pow` nahi: `using namespace std` ke saath apna `pow` naam ka function `<cmath>` wale se takraata.

**Java: wahi `long` ke saath.**

```java
static final long MOD = 1000000007L;
static long powerMod(long base, long e) {
    long result = 1;
    base %= MOD;
    while (e > 0) {
        if (e % 2 == 1) result = result * base % MOD;
        base = base * base % MOD;
        e /= 2;
    }
    return result;
}
// in main, for each n:
long ans = (powerMod(26, n) - powerMod(21, n) + MOD) % MOD;
```

`n` `in.nextLong()` se padha jaata hai. `Integer.parseInt` `2147483647` se upar kisi bhi value par exception phenkega.

## Code likho

Code se pehle sanity checks:

- Kya `MOD` integer `1000000007` hai, `1e9 + 7` nahi?
- Kya `n` 64-bit value ki tarah padha gaya?
- Kya dono powers fast power se nikli hain, `MOD` se neeche ki 2 values ke har product ke saath?
- Kya ghataav `(a - b + MOD) % MOD` hai?
- Kya `n = 1` par 5 aata hai?

[[code-tabs]]

Saare 5 programs `26^n` aur `21^n` wahi loop se nikaalte hain aur `+ MOD` ke saath ghataate hain. C++, Java aur C 64-bit integers use karte hain; har product `2^60` se neeche hai. JavaScript ke numbers sirf `2^53` tak exact hain, aur `n` aur products dono use paar karte hain, isliye JavaScript program `BigInt` use karta hai. Python `+ MOD` ke bina bhi theek rehta, kyunki uska `%` kabhi negative nahi, par reference use rakhta hai taaki code har language me ek jaisa padhe.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur har lambai ki 3 lines dekhte hain.

[[visual:password-dry-run]]

`n = 1` aur `n = 2` par fark chhote aur positive hain. `n = 7` par reduced powers ka fark `-769278414` hai, aur `1000000007` jodne se wo `230721593` ban jaata hai.

**Time complexity:** har sawaal O(log n), `n = 10^18` par 2 powers ke liye lagbhag 120 multiplications, to kul O(q · log n). Brute force har sawaal O(n) hai.

**Space complexity:** har sawaal O(1).

Dilchasp observations:

- **"Kam se kam 1" matlab "sab minus koi nahi".** Ulti ginti kai cases ko 1 ghataav bana deti hai.
- **Aazaad choices multiply hoti hain.** 26 choices wali `n` jagahein `26^n` deti hain.
- **Remainders ka ghataav negative ho sakta hai,** tab bhi jab asli fark positive ho.
- **Negatives par `%` languages me alag hai.** Python kabhi negative nahi; C, C++, Java aur JavaScript sign rakhte hain.
- **Remainder 0 ka matlab ginti 0 nahi.** Fermat ka theorem `n = M - 1` par 0 deta hai.

Humne kaise test kiya:

- `n ≤ 3` ke liye hamara checker har password list karta hai aur vowel wale ginta hai, jo khud formula check karta hai.
- Sirf un `n` wale tests jahan `26^n mod M < 21^n mod M`, gayab `+ M` pakadte hain.
- `M - 1` ke multiples ke paas wale `n` ke tests 0 ke paas jawab dete hain.
- `10^18` tak ke `n` wale tests seedhe loop ka time khatam kar dete hain.
- Float modulus ka output `235.0` samples par hi fail hota hai.

Aam galtiyan:

- Aakhri `%` se pehle `+ MOD` bhoolna.
- `1000000007` ki jagah `1e9 + 7` likhna.
- `21^n` ki jagah `5^n` ghataana.
- `n` ko `int` me padhna.
- Fast power ki jagah `n` baar multiply karna.

Is chapter ke related problems: `last-digits-of-power` (mod `10^k` me fast power), `mod-ledger-ops` (kadam-dar-kadam mod `M` me ghataav, usi `+ M` fix ke saath), `sum-of-squares-mod` (division wala formula, jahan 6 ka inverse chahiye), aur `geometric-sum-mod` (powers ka jod, jise `r - 1` ka inverse chahiye).

Interview follow-ups:

- **Agar password ko 36 symbols par kam se kam 1 vowel aur kam se kam 1 digit chahiye?** Inclusion-exclusion use karo: sab, minus bina vowel, minus bina digit, plus dono ke bina: `36^n - 31^n - 26^n + 21^n`. Har ghataav ko apna `+ M` chahiye.
- **Agar theek 1 vowel chahiye?** Uski jagah chuno (`n` tareeke), uska letter (5 tareeke), aur baaki jagah consonants: `n · 5 · 21^(n - 1)`. Multiply karne se pehle `n` ko mod `M` me reduce karo.
- **Agar kam se kam 2 vowels chahiye?** Sab minus koi nahi minus theek 1: `26^n - 21^n - n · 5 · 21^(n - 1)`.
- **Agar kai sawaal wahi bada `n` dohraayein?** Jawab ek map me `n` se result tak cache karo. `10^4` sawaalon ke saath seedha tareeka pehle se tez hai, par asli service me wahi lambaiyan baar-baar aati hain.
- **Agar modulus `10^18` tak hota?** Tab 2 remainders ke products 64 bits me fit nahi hote, aur `mulmod-big-modulus` jaisa safe multiply chahiye.

**Revision card:** kam se kam 1 vowel = `26^n - 21^n`; dono fast power se mod `1000000007` (integer literal), products `2^60` se neeche; `(a - b + M) % M` print karo; check karo ki `n = 1` par 5 aaye.

**Jab sawaal "kam se kam 1" kahe to ulta gino, bade exponent ko fast power par chhodo, aur har modular ghataav ko uska `+ M` do, kyunki remainders bhool jaate hain ki kaunsa number bada tha.**

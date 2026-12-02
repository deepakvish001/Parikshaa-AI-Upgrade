## Samasya

**Har sawaal `(r, n)` ke liye, jahan `r, n ≤ 10^18`, `S = 1 + r + r^2 + ... + r^n` mod `1000000007` print karo. Yahan `r^0 = 1`, `r = 0` ke liye bhi.**

```
Input:
3
2 3
1 4
10 2

Output:
15
5
111
```

`1 + 2 + 4 + 8 = 15`. `r = 1` ke saath har term 1 hai aur 5 terms hain, to jod 5 hai. `1 + 10 + 100 = 111`.

## Samasya samjho

Turant code par mat koodo. Is jod ka ek mashhoor naam hai, **geometric series**, aur ek mashhoor formula. Par formula me ek division hai, aur division theek wahi cheez hai jo modular arithmetic allow nahi karta. To hum dheere chalenge aur har tukda dekhenge.

Pehle, jod kya ho raha hai? Terms hain `r^0, r^1, ..., r^n`. Ye **`n + 1` terms** hain, `n` nahi. Pehla term hamesha `r^0 = 1` hai. `n = 0` par jod bas 1 hai; `n = 3` par ye `1 + r + r^2 + r^3` hai.

Kahani me Kamla mausam 0 me 1 packet se shuru karti hai, aur har packet agle mausam me `r` packets ban jaata hai. To mausam `i` me `r^i` packets hain, aur `S` mausam 0 se mausam `n` tak ke saare packets ginta hai.

`S` asal me kitna bada hai? `r = 2` aur `n = 62` par hi ye `2^63 - 1` hai, sabse badi signed 64-bit value. `r = 10^18` aur `n = 1` par `S = 10^18 + 1`; `n = 2` par isme 37 digits hain. `n = 10^18` par asli jod me `r = 2` ke liye bhi lagbhag `3 · 10^17` digits hain, kisi bhi computer ki kshamta se kahin zyada. To asli `S` kabhi compute nahi hota; sirf uska remainder hota hai, aur computation ka har kadam remainder hi rehna chahiye.

Wo details jo output tay karti hain:

- **`n` `10^18` ho sakta hai.** `10^18 + 1` tak terms hain. Hum unhe ek-ek karke nahi jod sakte.
- **`r` `10^18` ho sakta hai.** Wo modulus `1000000007` se bada hai, to kisi bhi cheez se multiply hone se pehle use reduce karna zaroori hai.
- **`r` 0 ya 1 ho sakta hai.** `r = 0` deta hai `1 + 0 + ... + 0 = 1`. `r = 1` deta hai `1 + 1 + ... + 1 = n + 1`.
- **`r` 0 ya 1 hue bina bhi 0 ya 1 jaisa bartaav kar sakta hai.** `r = 1000000008` remainder 1 chhodta hai, aur `r = 1000000007` 0 chhodta hai. Mod `M` me wo bilkul 1 aur 0 jaise hain.
- **Jawab ek remainder hai** 0 se `1000000006` tak, kabhi negative nahi.

Hal ka dhaancha, hal jaanne se pehle:

```
read q -> for each (r, n): reduce r -> S = closed formula mod M (with a division done safely) -> print
```

> **Note:** Jab kisi jod ka closed formula ho, to us par bharosa karne se pehle uske parameters ki khaas values par formula check karo. Yahan formula `r - 1` se divide karta hai, to `r = 1` ko alag dekhna hoga, aur mod `M` me iska matlab hai har wo `r` jiske liye `r mod M = 1`.

### Input ke baare me sawaal

- Kitne sawaal? **1 se 10^4 tak.**
- `r` kitna bada? **0 se 10^18 tak.** Wo 64-bit integer me fit hota hai, par `r · r` nahi.
- `n` kitna bada? **0 se 10^18 tak.** `n + 1` bhi 64 bits me fit hota hai.
- Kya `0^0` defined hai? **Haan, wo 1 hai.** To `r = 0, n = 0` deta hai 1.

### Output ke baare me sawaal

- Kya hamesha jawab hai? **Haan,** har sawaal ki 1 line.
- Kaunsi range? **0 se `1000000006` tak.**
- Kya remainder 0 ho sakta hai? **Haan,** jaise jab `r ≡ 1` aur `n + 1` `M` ka multiple ho.

Chhote sawaal, aur har jawab code me utarta hai: `r` ka reduction, 2 khaas values, 64-bit `n + 1`, aur non-negative result.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

**Example 1:** `r = 2, n = 3` → `15`.

**Kyun ye example?** Ye classic doubling hai: 1, 2, 4, 8. Jod `15` agli power `16` se 1 kam hai. Ye pattern dhyaan dene layak hai.

**Example 2:** `r = 10, n = 2` → `111`.

**Kyun ye example?** Base 10 me jod `n + 1` ones ki tarah likha jaata hai. Aur `111 = 999 / 9 = (10^3 - 1) / (10 - 1)`. Yahan division exact hai, par `9` 2 ki power nahi hai, to ye example parkhega ki hum divide kaise karte hain.

**Example 3:** `r = 1, n = 4` → `5`, aur `r = 1000000008, n = 5` → `6`.

**Kyun ye example?** `r = 1` wo case hai jise formula sambhaal nahi sakta, kyunki wo `r - 1 = 0` se divide karta hai. Aur `1000000008` maasoom lagta hai, par mod `1000000007` me wo 1 hai, to bina dikhe usi jaal me girta hai.

Chalo Example 1 par index 0 se shuru karte hain aur terms ek-ek karke jodte hain, ek chalta term aur ek chalta total rakhkar:

- term `1`, total `1`
- term `1 · 2 = 2`, total `3`
- term `2 · 2 = 4`, total `7`
- term `4 · 2 = 8`, total `15`

Aur Example 2:

- term `1`, total `1`
- term `10`, total `11`
- term `100`, total `111`

Totals `1, 3, 7, 15` har ek 2 ki kisi power se 1 kam hain, aur `1, 11, 111` har ek 10 ki power minus 1, 9 se divide. Ye formula ki taraf ishaara karta hai.

Observations:

- **`n + 1` terms hain,** aur har ek pichhle ka `r` guna hai.
- **Jod `(r^(n+1) - 1) / (r - 1)` jaisa dikhta hai:** `(16 - 1) / 1 = 15`, `(1000 - 1) / 9 = 111`.
- **`n = 10^18` ke saath `r^(n+1)` ko fast power chahiye.**
- **Formula divide karta hai,** aur hume mod `M` me divide karne ka tareeka chahiye hoga.
- **`r = 1` formula tod deta hai,** kyunki wo 0 se divide karega.

### Brute force

Chalta term aur total, mod `M` me:

```
rm = r % M
total = 0, term = 1
repeat n + 1 times:
    total = (total + term) % M
    term = term * rm % M
print total
```

Ye har `r` ke liye sahi hai, 0 aur 1 samet, aur kabhi overflow nahi hota: `term` aur `rm` `M` se neeche hain, to `term · rm` `M^2 < 2^60` se neeche hai, aur `total + term` `2M` se neeche. Ye theek waise hi hai jaise humne haath se joda.

Kitna dheema hai? Ye har sawaal par `n + 1` rounds karta hai. `n = 10^18` par 1 sawaal ke lagbhag `10^18` rounds. Lagbhag `10^9` simple kadam prati second par 1 sawaal ko lagbhag 30 saal chahiye, aur sawaal `10^4` tak hain. Hamare tests me kai sawaal `10^18` ke paas wale `n` ke saath hain, to is program ka koi mauka nahi; aisa ek akela sawaal bhi 1 second ki seema se lagbhag `10^9` guna upar hai. Ye kul milakar kuch million tak ke `n` ke liye theek hai, aur hamara checker chhote `n` ke liye yahi tareeka use karta hai.

### Optimal

**Kadam 1: closed formula.** Jod aur jod guna `r` ko ek ke upar ek likho:

```
S     = 1 + r + r^2 + ... + r^n
r · S =     r + r^2 + ... + r^n + r^(n+1)
```

Doosri line me se pehli ghataao. `r` se `r^n` tak har term dono lines me hai aur cancel ho jaata hai. Bachta hai doosri line se `r^(n+1)` aur pehli se `-1`:

```
r · S - S = r^(n+1) - 1
(r - 1) · S = r^(n+1) - 1
S = (r^(n+1) - 1) / (r - 1)          when r ≠ 1
```

Check karo: `r = 2, n = 3` deta hai `(16 - 1) / 1 = 15`. `r = 10, n = 2` deta hai `(1000 - 1) / 9 = 111`. Dono haath ke hisaab se milte hain. `r = 0` ke saath ye deta hai `(0 - 1) / (-1) = 1`, ye bhi sahi.

Power `r^(n+1)` nikaalna hume aata hai: fast power, `n + 1 ≤ 10^18 + 1` ke liye lagbhag 60 rounds.

**Kadam 2: seedha divide kyun nahi kar sakte.** Hamare paas `r^(n+1) - 1` khud nahi hai, sirf uska mod `M` wala remainder hai. Kya remainder ko divide kar sakte hain? Chhote modulus `M = 7` ke saath Example 2 par aazmao. Asli numerator `999` hai, aur `999 mod 7 = 5`. Denominator `9` hai, aur `9 mod 7 = 2`. Kya jawab `5 / 2` hai? Ye to integer bhi nahi. Aur asli jawab `111 mod 7 = 6`. **Division remainders se waise nahi guzarta jaise `+`, `-` aur `·` guzarte hain.** Agar C++ ya Java me remainders ko integer division se divide karo, to `5 / 2 = 2` milta hai, ek galat number, bina kisi chetavni ke.

**Kadam 3: inverse se guna karke divide karo.** Mod `M` me "`b` se divide karna" matlab "aise number `x` se guna karna jiske liye `b · x ≡ 1 (mod M)`". Aisa `x` `b` ka **modular inverse** hai. Aam numbers me 9 ka inverse `1/9` hai; mod `M` me wo 1 aur `M - 1` ke beech ka poora number hai.

`M = 7` ke liye `2` ka inverse `4` hai, kyunki `2 · 4 = 8 ≡ 1 (mod 7)`. To mod 7 me `5 / 2` hai `5 · 4 = 20 ≡ 6`. Aur `111 mod 7` bhi 6 hai. Chal gaya.

Ye kaam kyun karta hai? Kyunki `999 = 9 · 111`, aur mod 7 me ye padha jaata hai `5 ≡ 2 · 6`. Dono taraf 4 se guna karo, jo 2 ka inverse hai, to milta hai `5 · 4 ≡ 2 · 4 · 6 ≡ 1 · 6`. Inverse factor 2 ko waise hi cancel karta hai jaise aam numbers me `1/2` karta hai. To inverse se guna karna asli quotient ka remainder deta hai, jab bhi asli division exact ho, aur hamare formula me wo hamesha hai: `r - 1` `r^(n+1) - 1` ko exact divide karta hai.

`M = 1000000007` ke liye inverse kaise dhoondhein? Kyunki `M` **prime** hai, **Fermat's little theorem** kehta hai: har us `b` ke liye jo `M` ka multiple nahi,

```
b^(M - 1) ≡ 1 (mod M)
```

1 factor alag karo: `b · b^(M - 2) ≡ 1`. To `b^(M - 2)` `b` ka inverse hai. Ye bas 1 aur fast power hai, exponent `M - 2 = 1000000005` ke saath, lagbhag 30 rounds.

`M = 7` par check karo: 2 ka inverse `2^5 = 32` hona chahiye, aur `32 mod 7 = 4`, wahi 4 jo humne aazmakar paaya. Theorem sach kyun hai? Ek chhoti jhalak: numbers `1, 2, ..., M - 1` me se har ek ko `b` se guna karo. Kyunki `M` prime hai aur `b` uska multiple nahi, kinhi 2 products ka remainder same nahi hota, to products wahi numbers `1, 2, ..., M - 1` hain, doosre kram me. Sabko aapas me guna karo: `b^(M - 1) · (M - 1)! ≡ (M - 1)!`, aur `(M - 1)!` `M` ka multiple nahi, to wo cancel hota hai aur bachta hai `b^(M - 1) ≡ 1`. Poora proof ek baad ke stage me aata hai.

Example 2 ke liye `b = 9`, aur `9^(M - 2) mod M = 111111112`. Check: `9 · 111111112 = 1000000008 = M + 1 ≡ 1`. Phir

```
S = 999 · 111111112 mod M = 111
```

asli jawab, kyunki 111 `M` se neeche hai.

To plan ye hai:

```
rm  = r % M
pw  = rm^(n+1) mod M                     (fast power)
inv = (rm - 1)^(M - 2) mod M             (fast power, Fermat)
S   = (pw - 1 + M) % M * inv % M
```

**Kadam 4: case `r ≡ 1 (mod M)`.** Fermat's theorem ko chahiye ki `b` `M` ka multiple na ho. Yahan `b = rm - 1`, aur wo `M` ka multiple theek tab hai jab `rm = 1`. Tab `b ≡ 0`, aur 0 ka koi inverse nahi: har `x` ke liye `0 · x = 0`, kabhi 1 nahi. Agar bhool jaayein to code kya karta hai? `0^(M - 2) = 0`, to "inverse" 0 hai, aur program har `r ≡ 1` ke liye chupchaap 0 print karta hai.

Par is case me formula ki zaroorat hi nahi. Agar `rm = 1`, to har term `r^i ≡ 1^i = 1`, aur aise `n + 1` hain, to

```
S ≡ n + 1 (mod M)
```

`n + 1` `10^18 + 1` ho sakta hai, `M` se bahut upar, to hum `(n + 1) % M` print karte hain. `n = 10^18` ke liye ye `50` hai. `r = 1000000008, n = 5` ke liye ye `6` hai, Example 3 se milta hua.

**Kadam 5: case `r ≡ 0 (mod M)`.** Tab har `n ≥ 0` ke liye (`n + 1 ≥ 1`) `pw = 0`, to `pw - 1 = -1`. C++ aur Java me `-1 % M` hai `-1`, aur `(-1) · inv % M` negative hai. `(pw - 1 + M) % M` me `+ M` use `M - 1` bana deta hai. Aur `rm - 1 = -1`; hum `rm - 1 + M` likhte hain taaki fast power ko non-negative base mile, `M - 1`, jiska inverse khud `M - 1` hai (kyunki `(-1) · (-1) = 1`). To `S = (M - 1) · (M - 1) mod M = 1`, jo sahi hai: `1 + 0 + 0 + ... = 1`.

Ek aur value dekhne layak hai: `r = 1000000006`, jo mod `M` me `-1` hai. Tab terms badalte rehte hain `1, -1, 1, -1, ...`, to `S` 1 hai jab `n` even ho aur 0 jab `n` odd ho. Formula sehmat hai: odd `n` ke liye `pw = (-1)^(n+1) = 1`, aur numerator `1 - 1` 0 hai; even `n` ke liye `pw = -1`, numerator `-2` hai, denominator `-2` hai, aur `(-2) · (-2)^(-1) = 1`. `M - 1` jaisi values acche tests hain, kyunki unki powers haath se aasaani se pata chalti hain jabki code ko sirf bade numbers dikhte hain.

Chalo Example 1 ke 3 sawaal plan se chalaate hain, `M = 1000000007` ke saath:

- `r = 2, n = 3`: `rm = 2`, 1 nahi. `pw = 2^4 = 16`. `inv = 1^(M - 2) = 1`. `S = 15 · 1 = 15`.
- `r = 1, n = 4`: `rm = 1`, khaas case. `S = (4 + 1) % M = 5`.
- `r = 10, n = 2`: `rm = 10`. `pw = 10^3 = 1000`. `inv = 9^(M - 2) = 111111112`. `S = 999 · 111111112 mod M = 111`.

**Kuch overflow kyun nahi ho sakta?** `rm` pehle reduce hota hai, to wo `M < 2^30` se neeche hai. Fast power ke andar result aur base hamesha remainders hain, `M` se neeche, to har product `M^2 < 2^60` se neeche hai, signed 64-bit integer (lagbhag `9.22 · 10^18` tak) ke andar. `pw - 1 + M` `2M` se neeche hai. Aakhri product `((pw - 1 + M) % M) · inv` phir 2 remainders ka hai, `2^60` se neeche. `n + 1 ≤ 10^18 + 1` 64 bits me fit hota hai. 1 cheez jo overflow karti wo hai bina reduce kiya `r`: `r = 10^18` ke saath fast power ke andar pehla square `10^36` hota. Isiliye reduction sabse pehle aata hai.

**Ye sahi kyun hai?** Agar `rm ≠ 1`, to ghataav wali trick se `(rm - 1) · S ≡ rm^(n+1) - 1 (mod M)`, remainders ke saath, jo `+`, `-` aur `·` allow karte hain. Dono taraf `rm - 1` ke inverse se guna karne par, jo maujood hai kyunki `rm - 1` prime `M` ka multiple nahi, milta hai `S ≡ (rm^(n+1) - 1) · (rm - 1)^(M - 2)`. Agar `rm = 1`, to har term mod `M` me 1 hai aur `n + 1` terms hain.

**Kitna tez hai?** Har sawaal 2 fast powers karta hai: `rm^(n+1)` ke liye lagbhag 60 rounds aur inverse ke liye lagbhag 30. `10^4` sawaalon ke liye ye lagbhag `9 · 10^5` rounds hain.

Ek tareeka **bina kisi division ke** bhi hai, divide and conquer se. Maan lo `F(m) = 1 + r + ... + r^(m-1)`, pehle `m` terms ka jod. Tab `F(2k) = F(k) · (1 + r^k)`, kyunki terms ka doosra aadha pehle aadhe ka `r^k` guna hai. Aur `F(2k + 1) = F(2k) + r^(2k)`. `F(m)` ke saath `r^m` bhi lekar chalne par ye har kadam `m` aadha karta hai, to ye bhi lagbhag 60 kadam leta hai. Example 1 par `r = 2` aur `m = n + 1 = 4`: `F(1) = 1`, phir `F(2) = F(1) · (1 + 2^1) = 3`, phir `F(4) = F(2) · (1 + 2^2) = 3 · 5 = 15`. Wahi 15, aur ek bhi division nahi. Ye kisi bhi modulus ke liye chalta hai, prime ho ya nahi, aur `r ≡ 1` ke liye khaas case nahi maangta. Hamara checker formula test karne ke liye yahi use karta hai. Inverse wala formula wo hai jo ye chapter sikhaata hai, kyunki inverse wo auzaar hai jo tumhe baar-baar chahiye hoga.

Ab lalchaane wale galat raaste.

Pehla hai raw `r` par khaas case: `if (r == 1)`. Example 1 par ye chalta hai. **Lekin ye galat jawab deta hai!** `r = 1000000008` ke liye test `r == 1` false hai, to code formula me jaata hai, `rm - 1 = 0` ka inverse nikaalta hai, 0 paata hai, aur 6 ki jagah 0 print karta hai. Seekh: **pehle reduce karo, phir test karo.** Modular formula ka har khaas case remainder ka khaas case hai, input ka nahi.

Doosra hai `pw - 1` ke baad `+ M` bhoolna. Zyada tar tests paas ho jaate hain, kyunki `pw` kabhi-kabhi hi 0 hota hai. Par `r = 1000000007` ke liye `pw = 0`, `pw - 1 = -1`, aur Java 1 ki jagah `-1000000006`, ya koi aur negative number, print karta hai. Seekh: mod `M` me ghataav hamesha 0 se neeche ja sakta hai, to use hamesha uska `+ M` milta hai.

Teesra hai exponent me off-by-one: `rm^(n+1)` ki jagah `rm^n`. Formula `(r^n - 1) / (r - 1)` `n` terms ka jod hai, `1 + ... + r^(n-1)`. Example 1 par ye 15 ki jagah 7 print karta hai. Formula ko `n = 0` par check karna ise turant pakadta hai: jod 1 hona chahiye, aur `(r^0 - 1) / (r - 1) = 0`.

Chautha hai khaas case me `n + 1` ko bina `% M` print karna. Chhote tests par theek dikhta hai, aur phir `r = 1, n = 10^18` ke liye `1000000000000000001` print karta hai. Jawab remainder hona chahiye.

Paanchva hai remainders ko seedha divide karna, `(pw - 1) / (rm - 1)`, jaise Kadam 2 me. Ye tab sanyog se sahi hota hai jab asli numbers ka division exact ho aur kuch reduce na hua ho, isiliye chhote tests ise chhupa sakte hain.

> **Note:** Inverse `b^(M - 2)` sirf tab kaam karta hai jab `M` prime ho aur `b` `M` ka multiple na ho. Har baar use karte waqt dono shartein check karni hain: yahan `M = 1000000007` prime hai, aur case `b ≡ 0` theek `r ≡ 1` hai, jo formula se pehle sambhala jaata hai.

**C++: 2 fast powers aur khaas case.**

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
// for each question (r, n):
long long rm = r % MOD, ans;
if (rm == 1) {
    ans = (n + 1) % MOD;
} else {
    long long pw = power_mod(rm, n + 1);
    long long inv = power_mod(rm - 1 + MOD, MOD - 2);
    ans = (pw - 1 + MOD) % MOD * inv % MOD;
}
```

`rm - 1 + MOD` `rm = 0` par inverse ke base ko non-negative rakhta hai. Function ka naam `power_mod` hai, `pow` nahi, taaki wo `std::pow` se na takraaye.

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
// for each question (r, n):
long rm = r % MOD, ans;
if (rm == 1) {
    ans = (n + 1) % MOD;
} else {
    long pw = powerMod(rm, n + 1);
    long inv = powerMod(rm - 1 + MOD, MOD - 2);
    ans = (pw - 1 + MOD) % MOD * inv % MOD;
}
```

`r` aur `n` `in.nextLong()` se padhe jaate hain, kyunki dono `10^18` tak jaate hain.

## Code likho

Code se pehle sanity checks:

- Kya khaas case aur kisi bhi multiplication se pehle `r` mod `M` me reduce hua?
- Kya khaas case `rm == 1` hai, `r == 1` nahi?
- Kya khaas jawab `(n + 1) % M` hai?
- Kya exponent `n + 1` hai, `n` nahi?
- Kya inverse `(rm - 1 + M)^(M - 2)` hai, non-negative base ke saath?
- Kya numerator `(pw - 1 + M) % M` hai?
- Kya har product `M` se neeche ki 2 values ka hai?

[[code-tabs]]

Saare 5 programs ek hi plan follow karte hain: `r` reduce karo, `rm = 1` sambhaalo, phir 2 fast powers aur 1 product. C++, Java aur C 64-bit integers use karte hain, aur har product `2^60` se neeche rehta hai. JavaScript ke numbers sirf `2^53` tak exact hain, aur `r`, `n` aur products sab use paar karte hain, isliye JavaScript program `BigInt` use karta hai. Python me `pow(b, M - 2, M)` 1 call me inverse de deta, aur `pow(b, -1, M)` bhi, par reference loop likhta hai, baaki languages jaisa.

Input me `10^4` tak lines hain, har ek me 19 digits tak ke 2 numbers, lagbhag 400 KB. Ye chhota hai, par Java me `Scanner` se padhna phir bhi dheema hota, to Java program `In` reader use karta hai, aur C++ program C streams ke saath sync band karta hai. Har jawab 1 output buffer me jaata hai jo ant me ek baar print hota hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur dekhte hain kaise har sawaal apna raasta leta hai: `r = 2` aur `r = 10` ke liye formula, `r = 1` ke liye shortcut.

[[visual:seed-dry-run]]

`r = 2` ke liye `r - 1 = 1` ka inverse 1 hai, aur formula 15 deta hai. `r = 1` ke liye code formula ko chhoota hi nahi aur `n + 1 = 5` print karta hai. `r = 10` ke liye 9 ka inverse `111111112` hai, aur `999 · 111111112` 111 chhodta hai.

**Time complexity:** har sawaal O(log n + log M), fast power ke lagbhag 90 rounds, to kul O(q · (log n + log M)): `10^4` sawaalon ke liye lagbhag `9 · 10^5` rounds. Brute force har sawaal O(n) hai, `10^18` tak.

**Space complexity:** har sawaal O(1).

Dilchasp observations:

- **Khiskao aur ghataao.** `r · S - S` beech ke saare terms cancel kar deta hai, wahi trick jo kisi bhi geometric series ko jodti hai.
- **Prime ke mod me division inverse se guna hai,** aur Fermat inverse ko 1 aur fast power ki tarah deta hai.
- **0 ka inverse nahi hota,** aur Fermat chetavni nahi deta: wo 0 lautaata hai. Khaas cases formula se pehle pakadne hain.
- **Khaas cases remainder me rehte hain.** `r = 1000000008` bhes badla hua `r = 1` hai.
- **Formula `n = 0` par check hota hai.** Jod 1 hona chahiye.

Humne kaise test kiya:

- Chhote `n` terms ek-ek karke jodkar check hue, aur bade `n` divide and conquer se, jise koi inverse nahi chahiye.
- `r = 1 + k · M` wale tests raw `r` par tested khaas case pakadte hain, aur `n + 1 ≥ M` ke saath wo bina reduce kiya `n + 1` pakadte hain.
- `r = k · M` wale tests `r^(n+1) - 1` ko `-1` banaate hain aur gayab `+ M` pakadte hain.
- `r ≡ -1` wale tests aise jod dete hain jo 0 aur 1 ke beech badalte hain.
- `n = 0` aur chhote `r` wale tests off-by-one exponent pakadte hain.
- `10^18` ke paas `n` wale tests terms jodne ka time khatam kar dete hain.

Aam galtiyan:

- Terms ek-ek karke jodna.
- Remainders ko `/` se divide karna.
- `r` reduce karne se pehle `r == 1` test karna.
- `n + 1` ko bina `% M` print karna.
- `pw - 1` ke baad `+ M` bhoolna.
- `r^(n+1)` ki jagah `r^n` use karna.
- Bina reduce kiye `r` ko square karna aur overflow karna.

Is chapter ke related problems: `sum-of-squares-mod` (division wala ek aur closed formula, 6 se), `vowel-passwords-count` (2 fast powers aur `+ M` wala ghataav), `divisor-sum-from-factorization` (divisor sum isi jaisi geometric series ka product hai, usi khaas case `p ≡ 1` ke saath), aur `last-digits-of-power` (khud fast power, mod `10^k` me).

Interview follow-ups:

- **Agar modulus prime na ho, jaise `10^9`?** Tab Fermat ka inverse kaam nahi karta, aur `r - 1` modulus ke saath koi factor share karke inverse se bilkul vanchit ho sakta hai. Divide-and-conquer wala jod use karo, jise sirf `+` aur `·` chahiye.
- **Agar `a + a·r + ... + a·r^n` chahiye?** `S` ko `a mod M` se guna karo. 2 remainders ka 1 aur product.
- **Agar series `r^0` ki jagah `r^k` se shuru ho?** `r^k + ... + r^n = r^k · S(n - k)`, 1 aur fast power.
- **Kya inverse dhoondhne ka koi aur tareeka hai?** Haan, extended Euclidean algorithm use lagbhag utne hi kadamon me dhoondhta hai, aur har us modulus ke liye chalta hai jo `b` ke saath koi factor share na kare, prime ho ya nahi. Wo ek baad ke stage me aata hai; prime modulus ke liye Fermat sabse chhota code hai.
- **Agar ek hi `r` ke saath `10^6` sawaal hon?** `r - 1` ka inverse sabke liye same hai; use ek baar nikaalo.
- **Agar `1 + 2r + 3r^2 + ... + (n+1)r^n` chahiye?** Formula ka derivative lo, ya 3×3 matrix power use karo, wo auzaar jo ye chapter linear recurrences ke liye use karta hai.

**Revision card:** pehle `r` reduce karo; agar `r % M == 1`, jawab `(n + 1) % M` hai; warna `S = (r^(n+1) - 1 + M) % M · (r - 1)^(M - 2) % M`; 2 remainders ka har product `2^60` se neeche hai; check karo ki `n = 0` par 1 aaye.

**Lambe jod ko khiska kar 1 ghataav banao, division ko Fermat ke inverse se guna banao, aur `r` ki wo 1 value jahan inverse maujood nahi, formula ke dekhne se pehle hi pakad lo.**

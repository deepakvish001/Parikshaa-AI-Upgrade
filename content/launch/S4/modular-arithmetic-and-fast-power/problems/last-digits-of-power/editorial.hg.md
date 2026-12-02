## Samasya

**Har sawaal `(a, b, k)` ke liye, jahan `a, b ≤ 10^18` aur `1 ≤ k ≤ 9`, `a^b` ke aakhri `k` digits theek `k` digits me print karo, leading zeros ke saath. Yahan `0^0 = 1`.**

```
Input:
2
3 13 2
5 0 3

Output:
23
001
```

`3^13 = 1594323`, aur uske aakhri 2 digits `23` hain. `5^0 = 1`, aur slate par 3 digits dikhne chahiye, to wo `001` dikhati hai.

## Samasya samjho

Turant code par mat koodo. Kaam "power nikaalo" jaisa lagta hai, par `a^b` khud pahunch se bahar hai: `2^(10^18)` me lagbhag `3 · 10^17` digits hain, Sonepur ke har computer ki poori memory se zyada. To pehle ye pata karna hai ki asal me compute kya karna hai.

**Kisi number ke aakhri `k` digits uska mod `10^k` wala remainder hain.** `1594323` lo. `100` se divide karne par `1594323 = 15943 · 100 + 23` bachta hai. Quotient aakhri 2 digits ke alawa sab kuch hai, aur remainder theek aakhri 2 digits hai. Ye har `k` ke liye sach hai: `x` ko `10^k` se divide karne ka remainder wahi number hai jo `x` ke aakhri `k` digits banaate hain.

To kaam ye hai: **`a^b mod 10^k` compute karo, phir use theek `k` digits me likho.** Poori power ki kabhi zaroorat nahi.

Ab wo details jo output tay karti hain:

- **Leading zeros print hote hain.** `k = 6` ke saath `2^10 = 1024` hai `001024`. Remainder `1024` ek number hai; slate 6 characters ki string dikhati hai. Seedha `print(r)` zeros gira deta hai.
- **Remainder 0 ho sakta hai.** `k = 2` ke saath `10^3 = 1000` ke aakhir me `00` hai. Hum `00` print karte hain, `0` nahi.
- **`b = 0` par 1 aata hai.** Har `a` ke liye `a^0 = 1`, aur statement kehta hai ki ye `a = 0` par bhi sach hai. To `0 0 1` print karta hai `1`, aur `1000000000000000000 0 9` print karta hai `000000001`.
- **`a` `10^18` jitna bada ho sakta hai.** Wo signed 64-bit integer me fit hota hai (sabse bada lagbhag `9.22 · 10^18` hai), par aise 2 numbers ka guna nahi.
- **`b` `10^18` jitna bada ho sakta hai.** Hum `b` baar multiply nahi kar sakte.

Hal ka dhaancha, hal jaanne se pehle:

```
read q -> for each question: m = 10^k, r = a^b mod m (fast) -> print r with k digits
```

> **Note:** Jab problem kisi bahut bade number ke "aakhri digits" maange, to pehle use remainder me badlo: aakhri `k` digits = value mod `10^k`. Phir modular arithmetic ke niyam har multiplication ke baad remainder lene dete hain, aur numbers chhote rehte hain.

### Input ke baare me sawaal

- Kitne sawaal? **1 se 10^4 tak.**
- `a` kitna bada? **0 se 10^18 tak.** `long long` / `long` me fit hota hai, par aisi 2 values ka guna nahi.
- `b` kitna bada? **0 se 10^18 tak.** Wo 0 ho sakta hai.
- `k` kitna bada? **1 se 9 tak,** to modulus `m = 10^k` zyada se zyada `10^9` hai.
- Kya `0^0` defined hai? **Haan, yahan wo 1 hai.**

### Output ke baare me sawaal

- Kya hamesha jawab hai? **Haan,** har sawaal ki 1 line hai.
- Har line kitni lambi? **Theek `k` characters,** sab digits.
- Kya line sab zeros ho sakti hai? **Haan,** jab `10^k` `a^b` ko divide kare, jaise `k = 9` ke saath `10^9`.

Chhote sawaal, aur har jawab code ko chhoota hai: 64-bit type, `a` ka reduction, tez loop, shuruaati value 1 aur padding.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

**Example 1:** `3 13 2` → `23`, aur `5 0 3` → `001`.

**Kyun ye example?** `3^13` kaagaz par check karne layak chhota hai (`1594323`), aur 13 binary me `1101` hai, to ye tez tareeke ke dono tarah ke kadam dikhata hai. Doosre sawaal me `b = 0` hai, jahan loop kuch nahi karta, aur uske jawab ko 2 leading zeros chahiye.

**Example 2:** `999999999999999999 3 5` → `99999`.

**Kyun ye example?** `a` me 18 digits hain, to `a^3` me 54, 64 bits se bahut aage. Par `a` ke sirf aakhri 5 digits maayne rakhte hain: `a mod 10^5 = 99999`. Aur `99999 ≡ -1 (mod 10^5)`, to `99999^3 ≡ -1`, jo phir se `99999` hai. Ye example dikhata hai ki `a` ko sabse pehle reduce karna hai.

**Example 3:** `10 4 4` → `0000`, aur `10 3 4` → `1000`.

**Kyun ye example?** `10^4 = 10000` ke aakhir me 4 zero hain, to jawab sab zeros hai. `10^3 = 1000` me theek 4 digits hain, to padding ki zaroorat nahi. Saath rakhkar ye dikhaate hain ki output ki lambai sirf `k` par nirbhar hai, remainder ke size par kabhi nahi.

Chalo Example 1 par index 0 se shuru karte hain aur seedha tareeka chalaate hain: 3 se 13 baar multiply karo, har kadam ke baad sirf aakhri 2 digits rakho.

- `1 · 3 = 3`
- `3 · 3 = 9`
- `9 · 3 = 27`
- `27 · 3 = 81`
- `81 · 3 = 243 → 43`
- `43 · 3 = 129 → 29`
- `29 · 3 = 87`
- `87 · 3 = 261 → 61`
- `61 · 3 = 183 → 83`
- `83 · 3 = 249 → 49`
- `49 · 3 = 147 → 47`
- `47 · 3 = 141 → 41`
- `41 · 3 = 123 → 23`

Hume `23` milta hai, wahi jo `1594323` ke aakhri 2 digits hain. Har kadam ke baad aage ke digits giraana safe kyun hai? Kyunki `(x · y) mod m = ((x mod m) · (y mod m)) mod m`. Jo digits hum giraate hain wo `m` ka multiple hain, aur `m` ke multiple ko kisi se bhi guna karo, wo `m` ka multiple hi rehta hai, to wo aakhri `k` digits kabhi nahi badalta.

Observations:

- **Sirf `a mod 10^k` maayne rakhta hai.** `a` ke aage ke digits kisi bhi power ke aakhri `k` digits tak kabhi nahi pahunchte.
- **Har multiplication ke baad remainder le sakte hain.** Tab values `m ≤ 10^9` se neeche rehti hain.
- **`10^9` se neeche ki 2 values ka guna `10^18` se neeche hai,** jo 64 bits me fit hota hai (seema lagbhag `9.22 · 10^18` hai).
- **Seedha loop `b` multiplications karta hai,** aur `b` `10^18` ho sakta hai.

### Brute force

Seedha tareeka code me:

```
m = 10^k
r = 1 % m
repeat b times:
    r = r * (a % m) % m
print r with k digits
```

Ye saaf taur par sahi hai: har kadam `a` se ek baar multiply karta hai, aur remainder lene se aakhri `k` digits kabhi nahi badalte.

Kitna dheema hai? Ye har sawaal par `b` multiplications karta hai. `b = 10^18` par 1 sawaal ke liye `10^18` kadam. Computer ek second me lagbhag `10^9` simple kadam karta hai, to 1 sawaal me lagbhag 30 saal lagenge. Aur sawaal `10^4` tak hain. Brute force kuch hazaar tak ke `b` ke liye theek hai, uske aage bekaar.

### Optimal

Hume exponent `b` tak bahut kam kadamon me pahunchne ka tareeka chahiye. Chaabi hai **squaring**. Agar `a^4` pata hai, to `a^8 = a^4 · a^4` 1 multiplication hai, 4 nahi. Squaring har baar exponent double karta hai, to 60 squarings ke baad hamare paas `a^(2^60)` hai, aur `2^60` `10^18` se zyada hai.

Har `b` powers of 2 ka jod hai: uske binary digits. `13 = 8 + 4 + 1`, jo binary me `1101` hai. To

```
3^13 = 3^8 · 3^4 · 3^1
```

Ye tareeka, jise **binary exponentiation** ya fast power kehte hain, `b` ki bits par sabse neeche wali se chalta hai:

```
base = a % m          // base holds a^1, then a^2, a^4, a^8, ...
result = 1 % m
e = b
while e > 0:
    if e is odd: result = result * base % m     // this bit is 1: take this power
    base = base * base % m                      // next power of 2
    e = e / 2                                    // drop the lowest bit
```

Chalo Example 1 chalaate hain, `3^13` aur `m = 100`:

- `e = 13`, odd: `result = 1 · 3 = 3`. Phir `base = 3 · 3 = 9`, `e = 6`.
- `e = 6`, even: `result` 3 hi rehta hai. `base = 9 · 9 = 81`, `e = 3`.
- `e = 3`, odd: `result = 3 · 81 = 243 → 43`. `base = 81 · 81 = 6561 → 61`, `e = 1`.
- `e = 1`, odd: `result = 43 · 61 = 2623 → 23`. `base = 61 · 61 = 3721 → 21`, `e = 0`.

Loop `result = 23` par rukta hai, 13 seedhe kadamon jaisa hi, sirf 4 rounds me. Bases `3, 9, 81, 61` mod 100 me `3^1, 3^2, 3^4, 3^8` hain, aur result ne wahi liye jahan 13 ki bit 1 hai: `3^1 · 3^4 · 3^8 = 3^13`.

Doosre sawaal `5 0 3` ke liye: `m = 1000`, `result = 1`, aur `e = 0`, to loop kabhi nahi chalta. Hum `1` ko 3 digits me print karte hain: `001`.

Example 2 reduction ko kaam karte dikhata hai. `a = 999999999999999999`, `b = 3`, `k = 5`, to `m = 100000`. Pehle `base = a % m = 99999`. Ab 3 binary me `11` hai:

- `e = 3`, odd: `result = 1 · 99999 = 99999`. `base = 99999 · 99999 = 9999800001 → 1`, `e = 1`.
- `e = 1`, odd: `result = 99999 · 1 = 99999`. `base = 1`, `e = 0`.

Jawab `99999` hai. Sabse bade product ka size dekho: `9999800001`, lagbhag `10^10`. Reduction ke bina pehla square lagbhag `10^36` hota, aur koi 64-bit type use nahi rakh sakta. Ye bhi dekho ki `99999 · 99999` ne remainder 1 chhoda. Ye wahi pehle wala `-1 · -1 = 1` hai, ab digits me dikhta hua.

**Ye sahi kyun hai?** Har round ki shuruaat me `result · base^e ≡ a^b (mod m)`. Shuruaat me ye `1 · a^b` hai. Agar `e` odd hai, to `base` ka 1 factor `result` me le jaana aur phir base ko square karke `e` aadha karna product ko same rakhta hai; agar `e` even hai, to base ko square karna aur `e` aadha karna bhi use same rakhta hai. Jab `e = 0`, `base^0 = 1`, to `result ≡ a^b`.

**Kuch overflow kyun nahi ho sakta?** `result` aur `base` dono hamesha mod `m` ke remainders hain, to dono `m ≤ 10^9` se neeche hain. Har product `result · base` ya `base · base` tab `10^18` se neeche hai, aur sabse badi signed 64-bit value lagbhag `9.22 · 10^18` hai. To product fit hota hai, aur `% m` use agle multiplication se pehle `10^9` se neeche le aata hai. Ye sirf isliye sach hai kyunki humne `a` ko pehle reduce kiya. Agar `base` `a = 10^18` se shuru hota, to pehla `base · base` `10^36` hota.

**Kitna tez hai?** Har round `e` ko aadha karta hai, to lagbhag `log2(b)` rounds hain: `b = 10^18` ke liye 60. `10^4` sawaalon ke saath ye lagbhag `6 · 10^5` multiplications hain, kisi bhi language ke liye kuch nahi.

Ab lalchaane wale galat raaste.

Pehla hai `a` ka reduction bhool jaana. "Loop har multiplication ke baad `% m` leta hai, to values chhoti rehti hain." **Lekin ye galat jawab deta hai!** Pehla product pehle `% m` se pehle hota hai. `base = a = 999999999999999999` ke saath `base · base` lagbhag `10^36` hai. Java `long` me product chupchaap mod `2^64` ghoom jaata hai, to remainder kachra hai, kabhi negative. C++ me signed overflow to undefined behaviour hai. Seekh: **har input ko uske pehle multiplication se pehle reduce karo**, baad me nahi.

Doosra galat raasta hai remainder ko number ki tarah print karna. Example 1 par ye `23` aur `1` print karta hai, aur doosri line galat hai. Sawaal slate ke digits ka hai, aur slate me `k` jagah hain. Fix hai pad karna: Python me `zfill(k)`, C me `printf("%0*lld", k, r)`, JavaScript me `padStart(k, "0")`, ya C++ aur Java me aage `'0'` characters jodna jab tak lambai `k` na ho.

Teesra galat raasta ek "smart" shortcut hai: "agar `a mod 10^k` 0 hai, to jawab `k` zeros hai, loop chhod do." Ye `b ≥ 1` par chalta hai. Par `b = 0` par `a^0 = 1`, aur jawab `0...01` hai. Shortcut `1000000000000000000 0 9` ke liye `000000001` ki jagah `000000000` print karta hai. Shortcut ko definition ke har case ka dhyaan rakhna chahiye, aur `b = 0` wahi case hai jo log bhool jaate hain.

> **Note:** `result` ko `1 % m` se shuru karo, `0` se nahi aur `a` se nahi. 1 se shuru karne par `b = 0` bina special case ke chalta hai. `% m` sirf `m = 1` par maayne rakhta hai, jo yahan nahi ho sakta (`k ≥ 1` se `m ≥ 10`), par ye acchi aadat hai un problems ke liye jahan modulus 1 ho sakta hai.

**C++: `long long` ke saath fast power, phir padding.**

```cpp
long long m = 1;
for (int i = 0; i < k; i++) m *= 10;
long long base = a % m, result = 1 % m, e = b;
while (e > 0) {
    if (e % 2 == 1) result = result * base % m;
    base = base * base % m;
    e /= 2;
}
string s = to_string(result);
cout << string(k - s.size(), '0') << s << "\n";
```

`m` 10 se multiply karke banaya gaya hai, `pow(10, k)` se nahi, kyunki `pow` floating point me kaam karta hai aur `double` lautaata hai. `k ≤ 9` ke liye wo aksar exact hoga, par integer code sawaal hi khatam kar deta hai.

**Java: wahi `long` ke saath.**

```java
long m = 1;
for (int i = 0; i < k; i++) m *= 10;
long base = a % m, result = 1 % m, e = b;
while (e > 0) {
    if (e % 2 == 1) result = result * base % m;
    base = base * base % m;
    e /= 2;
}
String s = Long.toString(result);
StringBuilder line = new StringBuilder();
for (int i = s.length(); i < k; i++) line.append('0');
line.append(s);
```

`a` aur `b` `in.nextLong()` se padhe jaate hain. `Integer.parseInt` `10^18` par exception phenkega.

## Code likho

Code se pehle sanity checks:

- Kya `m = 10^k` integers se bana hai, aur kya wo zyada se zyada `10^9` hai?
- Kya `a` pehle multiplication se pehle mod `m` me reduce hua?
- Kya `result`, `base` aur products 64-bit hain?
- Kya `result` 1 se shuru hota hai, taaki `b = 0` par 1 aaye, `a = 0` par bhi?
- Kya jawab theek `k` digits me print hota hai?

[[code-tabs]]

Saare 5 programs `m` banaate hain, `a` reduce karte hain, zyada se zyada 60 rounds ka wahi loop chalaate hain aur result ko `k` digits tak pad karte hain. C++, Java aur C 64-bit integers use karte hain. JavaScript ke numbers sirf `2^53` tak exact hain, lagbhag `9 · 10^15`, jo `10^18` se kam hai: input `a` aur product `base · base` dono use paar kar sakte hain. Isliye JavaScript program sab kuch `BigInt` me karta hai. Python integers ki koi seema nahi, to wahan overflow ka sawaal nahi, par loop wahi hai. Python ka built-in `pow(a, b, m)` yahi kaam karta hai, aur hamara checker use use karta hai, par loop ek baar khud likhna faayde ka hai, kyunki C++ aur Java me `long long` ke liye aisa built-in nahi hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur dekhte hain kaise base square hota hai jabki result zaroori powers uthaata hai.

[[visual:slate-dry-run]]

Bases `3, 9, 81, 61` mod 100 me `3^1, 3^2, 3^4, 3^8` hain. Result unme se 3 leta hai, `1101` ki bits par, aur 23 par khatam hota hai. Doosra sawaal loop me ghusta hi nahi aur `001` print karta hai.

**Time complexity:** har sawaal O(log b), `b = 10^18` ke liye lagbhag 60 rounds, to kul O(q · log b): `10^4` sawaalon ke liye lagbhag `6 · 10^5` multiplications. Brute force ko har sawaal `b` kadam chahiye, `10^18` tak.

**Space complexity:** har sawaal O(1), plus output.

Dilchasp observations:

- **Aakhri `k` digits matlab mod `10^k`.** Kahani ke shabd ek remainder chhupaate hain.
- **Squaring exponent double karta hai.** Isiliye 60 rounds `10^18` tak pahunchte hain.
- **`b` ke binary digits batate hain ki kaunsi powers multiply karni hain.** `13 = 1101` leta hai `a^1`, `a^4` aur `a^8`.
- **Overflow ki seema factors ke baare me hai, result ke nahi.** Dono factors `10^9` se neeche hon to har product `10^18` se neeche rehta hai.
- **Formatting jawab ka hissa hai.** `001` aur `1` alag outputs hain.

Humne kaise test kiya:

- Python ke built-in `pow` ne har test check kiya.
- `10^18` ke paas wale `a` ke tests `a` ka chhoota reduction pakadte hain.
- Jin tests me remainder chhota aur `k` bada hai, wo gayab leading zeros pakadte hain.
- Jin tests me `a` `10^9` ka multiple hai aur `b = 0`, wo zero shortcut pakadte hain.
- `10^18` tak ke `b` wale tests seedhe loop ka time khatam kar dete hain.
- `k = 1` aur `k = 9` wale tests modulus ke dono sire check karte hain.

Aam galtiyan:

- `a`, `b` ya products ke liye `int` use karna.
- Loop se pehle `a % m` bhoolna.
- Remainder ko bina padding print karna.
- `b = 0` ko special case banana aur `a = 0` par galat kar dena.
- `m` ko floating-point `pow` se nikaalna.
- `b` baar multiply karna.

Is chapter ke related problems: `mod-ledger-ops` (har kadam ke baad bina negatives ke remainder lena), `mulmod-big-modulus` (kya karein jab modulus khud `10^18` tak ho, to factors `10^9` se neeche nahi rehte), `power-with-digit-exponent` (`10^5` digits wala exponent), aur `vowel-passwords-count` (2 fast powers aur ek ghataav).

Interview follow-ups:

- **Agar `k` 18 tak ho sake?** Tab `m` `10^18` ho sakta hai, factors `10^18` ke paas ho sakte hain, aur unka guna 64 bits me fit nahi hota. Safe multiply chahiye: C++ me `__int128`, ya doubling multiply. Yahi `mulmod-big-modulus` hai.
- **Agar pehle `k` digits chahiye?** Wahan remainders madad nahi karte. Logarithms use karte hain: `b · log10(a)` ka fractional hissa aage ke digits deta hai.
- **Agar exponent ek tower ho, jaise `a^(b^c)`?** Aakhri digits ke liye exponent ko seedha mod `10^k` me reduce nahi kar sakte. Uske liye aur number theory chahiye, jo prime modulus ke liye is chapter me aage aati hai.
- **Kya recursion se kar sakte hain?** Haan: `a^b = (a^(b/2))^2`, aur `b` odd ho to `a` se guna. Wahi idea hai, upar se neeche, lagbhag 60 ki recursion depth ke saath.

**Revision card:** aakhri `k` digits = mod `10^k`; pehle `a` reduce karo; `result = 1`; base square karo aur `e` aadha karo, `e` odd ho to multiply karo; dono factors `10^9` se neeche, to products `10^18` se neeche; `k` digits me print karo.

**Bahut badi powers kabhi poori compute nahi hoti: sirf zaroori remainder rakho, lagbhag 60 kadamon me squaring se exponent tak chadho, aur yaad rakho ki jawab theek `k` digits ki string hai.**

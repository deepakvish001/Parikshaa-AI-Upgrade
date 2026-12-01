## Samasya

**Har sawaal `(a, b, m)` ke liye, jahan `0 ≤ a, b < m ≤ 10^18`, `a · b mod m` print karo. Product `a · b` khud `10^36` ke paas ho sakta hai aur 64 bits me fit nahi hota.**

```
Input:
2
987654321987654321 11 1000000000000000000
4 2 7

Output:
864197541864197531
1
```

`987654321987654321 · 11 = 10864197541864197531`. Isme 20 digits hain, aur mod `10^18` wala remainder aakhri 18 rakhta hai: `864197541864197531`. `4 · 2 = 8`, aur `8 mod 7 = 1`.

## Samasya samjho

Turant code par mat koodo. Ab tak lagbhag har modular problem me modulus lagbhag `10^9` tha, aur niyam seedha tha: dono factors `10^9` se neeche rakho, to unka product `10^18` se neeche hai, aur 64-bit integer use rakh leta hai. Ye problem us niyam ko jaan-boojh kar todti hai. Modulus khud `10^18` ho sakta hai. Tab factors `10^18` ke paas ho sakte hain, aur unka product `10^36` ke paas.

64-bit integer kitna bada ho sakta hai?

- **Signed** (C++ me `long long`, Java me `long`): `2^63 - 1` tak, lagbhag `9.22 · 10^18`.
- **Unsigned** (`unsigned long long`): `2^64 - 1` tak, lagbhag `1.8 · 10^19`.

`10^36` dono se lagbhag `10^17` guna bada hai. To **yahan 64 bits me `a * b % m` chhota risk nahi hai; zyada tar inputs par ye galat hai.** `%` chalne se pehle hi multiplication overflow ho jaata hai.

Overflow par kya hota hai? Java me `long` product sirf apni neeche ki 64 bits rakhta hai: wo mod `2^64` ghoom jaata hai, aur result negative bhi ho sakta hai. C++ me signed overflow undefined behaviour hai: compiler maan sakta hai ki ye kabhi nahi hota, aur kuch bhi nikal sakta hai. C++ me unsigned overflow defined hai (mod `2^64` ghoomta hai), to program chupchaap chalta hai aur galat number ka remainder print karta hai.

To asal kaam ye hai: **`a · b` ko kabhi 64-bit variable me rakhe bina `a · b mod m` nikaalo.**

Wo details jo output tay karti hain:

- **`a` aur `b` pehle se `m` se neeche hain.** Unhe pehle reduce karne ki zaroorat nahi. Har ek 64 bits me fit hota hai.
- **`m` 1 ho sakta hai.** Tab `a = b = 0` aur jawab 0 hai.
- **Jawab `m` se neeche hai,** to wo phir 64 bits me fit hota hai. Sirf beech ka kadam bahut bada hai.

Hal ka dhaancha, hal jaanne se pehle:

```
read q -> for each question: r = a * b mod m without overflow -> print r
```

> **Note:** `x * y % m` likhne se pehle poochho ki `x` aur `y` kitne bade ho sakte hain. Agar dono `10^9` se neeche hain, to product 64 bits me fit hota hai. Agar koi bhi lagbhag `3 · 10^9` ya zyada tak ja sakta hai, to product ki seema phir se check karo. Yahan dono `10^18` ho sakte hain, to seedha product bahar hai.

### Input ke baare me sawaal

- Kitne sawaal? **1 se 10^4 tak.**
- `m` kitna bada? **1 se 10^18 tak.**
- `a` aur `b` kitne bade? **0 se `m - 1` tak.**
- Kya `a`, `b`, `m` 64 bits me fit hote hain? **Haan,** saare 3.
- Kya `a · b` 64 bits me fit hota hai? **Nahi,** wo lagbhag `10^36` ho sakta hai.

### Output ke baare me sawaal

- Kya hamesha jawab hai? **Haan,** har sawaal ki 1 line.
- Jawab kitna bada? **0 se `m - 1` tak,** to 64 bits me fit hota hai.

Chhote sawaal, par ye theek dikhaate hain ki khatra kahan hai: input me nahi, output me nahi, sirf product me.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

**Example 1:** `4 2 7` → `1`.

**Kyun ye example?** Ye bahut chhota hai, to kisi bhi tareeke ka har kadam kaagaz par dikh jaata hai. `4 · 2 = 8 = 7 + 1`.

**Example 2:** `987654321987654321 11 1000000000000000000` → `864197541864197531`.

**Kyun ye example?** Product `10864197541864197531` `9.22 · 10^18` se zyada hai, to signed 64-bit integer me overflow hota hai, par `1.8 · 10^19` se kam hai, to unsigned me fit ho jaata hai. Ye dikhata hai ki chhota `b` bhi signed product tod sakta hai.

**Example 3:** `999999999999999999 999999999999999998 1000000000000000000` → `2`.

**Kyun ye example?** Dono factors `10^18` ke paas hain, aur product `10^36` ke paas: ye har 64-bit type todta hai. Jawab haath se check karne ka ek accha tareeka bhi hai: `a = m - 1` aur `b = m - 2`, to `a ≡ -1` aur `b ≡ -2 (mod m)`, aur `a · b ≡ (-1) · (-2) = 2`.

Chalo Example 1 par index 0 se shuru karte hain aur sochte hain ki multiplication hai kya. `4 · 2` matlab 4 ko do baar jodna:

- `r = 0`
- `r = 0 + 4 = 4`
- `r = 4 + 4 = 8 → 8 mod 7 = 1`

To `a · b mod m` hai `a` ko `b` baar jodna, har jod ke baad `% m` lekar. Kya jod overflow ho sakta hai? `r` `m` se neeche hai aur `a` `m` se neeche hai, to `r + a` `2m ≤ 2 · 10^18` se neeche hai, jo signed 64-bit integer me fit hota hai. **Jahan multiplications safe nahi, wahan jod safe hain.** Ye pehli samajh hai.

Observations:

- **Khatra sirf product me hai.** Inputs aur output sab 64 bits me fit hote hain.
- **`m` se neeche ki 2 values ka jod `2 · 10^18` se neeche hai,** signed 64 bits me safe.
- **Multiplication baar-baar ka jod hai,** to hum `a · b` sirf jod se bana sakte hain.
- **Par `b` `10^18` ke paas ho sakta hai,** to `a` ko utni baar jodna bahut dheema hai.

### Brute force

`a` ko `b` baar jodo:

```
r = 0
repeat b times:
    r = (r + a) % m
print r
```

Ye sahi hai, aur kabhi overflow nahi hota: har jod `2m` se neeche hai. Par ye har sawaal par `b` jod karta hai. `10^18` ke paas wale `b` ke liye 1 sawaal ke `10^18` kadam, `10^9` kadam prati second par lagbhag 30 saal. Aur `10^4` sawaal hain. Brute force sirf chhote `b` ke liye kaam ka hai. Tests check karne wala hamara asli brute aur bhi seedha hai: Python integers ki koi seema nahi, to Python me `a * b % m` exact hai.

### Optimal

2 acche tareeke hain, aur dono jaanne layak hain.

**Tareeka 1: chauda type (C aur C++).** GCC aur Clang C aur C++ ko ek 128-bit integer dete hain, `__int128`. Signed me wo `2^127 - 1` tak rakhta hai, lagbhag `1.7 · 10^38`; unsigned me lagbhag `3.4 · 10^38`. Hamara product `10^36` se neeche hai, to aaraam se fit hota hai:

```
r = (long long)((__int128)a * b % m)
```

Cast `(__int128)a` multiplication ko 128 bits me karwata hai. Cast ke bina `a * b` pehle 64 bits me compute hota aur conversion se pehle hi overflow ho jaata. Remainder `m ≤ 10^18` se neeche hai, to use wapas `long long` me cast karna safe hai. Har sawaal 1 kadam. Java me `__int128` nahi hai, Python ko iski zaroorat nahi, aur JavaScript me hum `BigInt` use karte hain.

**Tareeka 2: double-and-add (har language).** Ye fast power hai, multiplications ki jagah jod ke saath. Fast power `a^b` ko squares `a, a^2, a^4, ...` se banata hai; yahan hum `a · b` ko doublings `a, 2a, 4a, 8a, ...` se banaate hain, aur wo jodte hain jahan `b` me 1 bit hai.

`11` binary me `1011` hai, to `11 = 8 + 2 + 1` aur `a · 11 = 8a + 2a + a`.

```
result = 0
x = a              // x holds a, 2a, 4a, 8a, ... (mod m)
y = b
while y > 0:
    if y is odd: result = (result + x) % m     // this bit of b is 1: add this copy
    x = (x + x) % m                            // next doubling
    y = y / 2                                   // drop the lowest bit
```

Chalo Example 1 chalaate hain, `4 · 2 mod 7`. `2` binary me `10` hai.

- `y = 2`, even: `result` 0 hi rehta hai. `x = 4 + 4 = 8 → 1`, `y = 1`.
- `y = 1`, odd: `result = 0 + 1 = 1`. `x = 1 + 1 = 2`, `y = 0`.

Jawab 1 hai. Yahan `x = 1` ka matlab hai `2 · 4 = 8 ≡ 1 (mod 7)`.

Ab Example 2, `a = 987654321987654321`, `b = 11 = 1011`, `m = 10^18`:

- `y = 11`, odd: `result = 987654321987654321`. `x = 2a = 1975308643975308642 → 975308643975308642`, `y = 5`.
- `y = 5`, odd: `result = 987654321987654321 + 975308643975308642 = 1962962965962962963 → 962962965962962963`. `x = 950617287950617284`, `y = 2`.
- `y = 2`, even: `result` wahi rehta hai. `x = 901234575901234568`, `y = 1`.
- `y = 1`, odd: `result = 962962965962962963 + 901234575901234568 = 1864197541864197531 → 864197541864197531`. `x` phir double hota hai, `y = 0`.

Jawab `864197541864197531` hai, poore product ke aakhri 18 digits jaisa hi. Sabse bada number jo humne kabhi rakha wo `1975308643975308642` tha, `2 · 10^18` se neeche.

Example 3 bit-dar-bit chalaane ke liye bahut lamba hai (`b` me 60 bits hain), par tayyar program ki jaanch ke liye accha hai. Hume pata hai jawab 2 hona chahiye, kyunki `a ≡ -1` aur `b ≡ -2`. Agar tumhara program kuch aur print kare, to kahin product overflow hua. Yahi trick muft me kai test cases deti hai: chhote `x` aur `y` ke saath `a = m - x` aur `b = m - y` chuno, aur jawab bas `x · y mod m` hai. Hamare `neg` tests theek isi tarah bane hain. Ye aadat rakhne layak hai: **jab bada case haath se check na ho sake, to aisa input dhoondho jiska jawab tumhe kisi aur wajah se pata ho.**

**Ye sahi kyun hai?** Har round ki shuruaat me `result + x · y ≡ a · b (mod m)`. Shuruaat me ye `0 + a · b` hai. Agar `y` odd hai, to `x` ki 1 copy `result` me le jaana, phir `x` double karna aur `y` aadha karna jod ko same rakhta hai; agar `y` even hai, to `x` double karna aur `y` aadha karna bhi use same rakhta hai. `y = 0` par `result ≡ a · b`.

**Kuch overflow kyun nahi ho sakta?** `result` aur `x` hamesha mod `m` ke remainders hain, to dono `m ≤ 10^18` se neeche hain. Har jod `result + x` ya `x + x` `2 · 10^18` se neeche hai, aur signed 64-bit lagbhag `9.22 · 10^18` tak jaata hai. Phir `% m` use wapas `m` se neeche le aata hai. Kabhi 2 bade numbers ka product nahi banta.

**Kitna tez hai?** Har round `y` ko aadha karta hai, to `b < 10^18` ke liye lagbhag 60 rounds, har ek me 2 jod aur 2 remainders. `10^4` sawaalon ke liye ye lagbhag `6 · 10^5` rounds hain.

Ab lalchaane wale galat raaste.

Pehla: "`unsigned long long` `1.8 · 10^19` tak jaata hai, itna kaafi hona chahiye." Example 2 ke liye kaafi hai. **Lekin ye galat jawab deta hai!** Example 3 par product lagbhag `10^36` hai, aur unsigned type use mod `2^64` ghuma deta hai. Kyunki unsigned overflow defined hai, kuch crash nahi hota, aur program poore bharose se galat number print karta hai. Seekh: jab value `10^17` guna badi ho, to type ki range double karne se madad nahi milti; chunne se pehle **value ki seema ko type ki seema se milao**.

Doosra: "`double` `10^308` tak jaata hai, to overflow nahi ho sakta." Sach hai, par `double` sirf 53 bits ki precision rakhta hai, lagbhag 16 significant digits. `10^36` ke paas wala product apne pehle 16 digits tak round ho jaata hai, aur aakhri 20 digits, theek wahi jin par remainder nirbhar hai, kho jaate hain. JavaScript me seedhe `Number` ke saath yahi hota hai. Seekh: floating point naap-tol ke liye hai, exact remainders ke liye nahi.

Teesra: `(a % m) * (b % m) % m` compute karna. Ye aam "pehle reduce karo" wali salah hai, aur aam taur par sahi hai, par yahan `a` aur `b` pehle se `m` se neeche hain, to isse kuch nahi badalta. Reduce karna tabhi madad karta hai jab reduced values kaafi chhoti hon; `m = 10^18` ke saath wo nahi hoti.

> **Note:** Java me `Math.multiplyHigh(a, b)` bhi hai (Java 9 aur baad me), jo 128-bit product ki upar ki 64 bits lautaata hai. Use neeche ki 64 bits ke saath jodkar remainder banana mumkin hai par jhanjhat wala, aur galti aasaan hai. Double-and-add chhota hai, har language me chalta hai, aur Java reference me wahi hai.

**C++: `long long` ke saath double-and-add.**

```cpp
long long result = 0, x = a, y = b;
while (y > 0) {
    if (y % 2 == 1) result = (result + x) % m;
    x = (x + x) % m;
    y /= 2;
}
cout << result << "\n";
```

C++ me tum `(long long)((__int128)a * b % m)` bhi likh sakte ho. Hamara C reference `unsigned __int128` ke saath yahi karta hai.

**Java: wahi `long` ke saath.**

```java
long result = 0, x = a, y = b;
while (y > 0) {
    if (y % 2 == 1) result = (result + x) % m;
    x = (x + x) % m;
    y /= 2;
}
out.append(result).append('\n');
```

`a`, `b` aur `m` `in.nextLong()` se padhe jaate hain, kyunki wo `10^18` tak jaate hain.

## Code likho

Code se pehle sanity checks:

- Kya koi `a * b` 64 bits me compute ho raha hai? Nahi hona chahiye.
- Doubling loop me kya `result` aur `x` dono hamesha `m` se neeche hain?
- Kya har jod `2 · 10^18` se neeche hai?
- `__int128` ke saath, kya cast ek factor par hai, multiplication se pehle?
- Kya `m = 1` par 0 aata hai?

[[code-tabs]]

Python, C++ aur Java programs double-and-add use karte hain, to neeche ka dry run saare 3 se line-dar-line milta hai. C program product ke liye `unsigned __int128` use karta hai, 1 kadam wala tareeka. JavaScript program `BigInt` use karta hai, jiski koi seema nahi, to wahan `a * b % m` exact hai. Python bhi seedha `a * b % m` likh sakta tha, kyunki Python integers ki koi seema nahi; hum loop rakhte hain taaki idea har language me dikhe.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur dekhte hain kaise `x` double hota hai jabki `result` zaroori copies ikattha karta hai.

[[visual:seal-dry-run]]

Pehli bori ke liye `x` mod `10^18` me `a, 2a, 4a, 8a` se guzarta hai, aur result unme se 3 jodta hai, `1011` ki 1 bits par. Doosri ke liye `x` banta hai `8 mod 7 = 1`, aur result use ek baar jodta hai.

**Time complexity:** double-and-add ke saath har sawaal O(log b), lagbhag 60 rounds, to kul O(q · log b). `__int128` ke saath har sawaal O(1). Brute force O(b) hai, har sawaal `10^18` tak.

**Space complexity:** har sawaal O(1).

Dilchasp observations:

- **Overflow sirf beech ke kadam me hai.** Inputs aur outputs fit hote hain; product nahi.
- **Jod multiplications se zyada safe hain.** `m` se neeche ki 2 values ka jod `2m` se neeche hai; product `m^2` ho sakta hai.
- **Double-and-add multiplication ke liye fast power hai.** Squares doublings ban jaate hain, aur products jod.
- **Chauda type sabse chhota fix hai,** par sirf jahan wo maujood ho, aur sirf sahi jagah cast ke saath.
- **Floating point theek wahi digits kho deta hai jo remainder ko chahiye.**

Humne kaise test kiya:

- Python ke exact integers ne har test check kiya.
- `10^18` ke paas dono factors wale tests har 64-bit product todte hain, signed aur unsigned.
- `2^63` se thoda upar wale products signed product todte hain par unsigned nahi, aur `2^64` se upar wale dono todte hain.
- Lagbhag 30 digits wale products `double` version todte hain.
- `m = 1`, `a = 0`, aur `a · b` theek `m` ka multiple wale tests 0 jawab check karte hain.
- `10^18` ke paas `b` wale tests baar-baar jodne ka time khatam kar dete hain.

Aam galtiyan:

- 64 bits me `a * b % m` likhna.
- Unsigned par jaana aur sochna ki range kaafi hai.
- Product ke liye `double` ya `long double` use karna.
- `(__int128)(a * b)` likhna, jo overflow ke baad cast karta hai.
- `a` ko b baar jodna.

Is chapter ke related problems: `last-digits-of-power` (fast power jahan modulus zyada se zyada `10^9` hai, to seedhe products safe hain), `mod-ledger-ops` (chalti value ko mod `1000000007` me rakhna), `power-tower-mod-prime` (exponents mod `M - 1` me reduce), aur `vowel-passwords-count` (mod `1000000007` me 2 powers aur ek ghataav).

Interview follow-ups:

- **`m` `10^18` tak ho to `a^b mod m` kaise nikaaloge?** Fast power use karo, par uske andar har `x * y % m` ko is safe multiply se badlo. Fast power ke andar double-and-add ke saath cost har power ke lagbhag `60 · 60` kadam hai. Ye 64-bit numbers ke primality tests ki neev hai, jo ek baad ke stage me aate hain.
- **Kya double-and-add `%` ki jagah ghataav se ho sakta hai?** Haan: kyunki `result + x < 2m`, ek `if (result >= m) result -= m` kaafi hai, aur ye division se tez hai.
- **Agar `a` aur `b` `m` se neeche na hon?** Pehle unhe `a % m` aur `b % m` se reduce karo. Tab wo `m` se neeche hain aur wahi tareeka chalta hai.
- **Kya `long double` wali koi trick hai?** Kuch programmers quotient `a · b / m` ko `long double` me andaaza lagaate hain, phir remainder ko 64-bit arithmetic se theek karte hain jise ghoomne ki chhoot hai. Ye chal sakta hai, par platform ke `long double` me 64 bits ki precision hone par nirbhar hai, aur details me galti aasaan hai. Interview me pehle double-and-add ya `__int128` samjhao.
- **Agar `m` `9 · 10^18` tak ho sake?** Tab `result + x` signed seema paar kar sakta hai. Unsigned 64-bit jod use karo, ya ghataav wala roop `if (result >= m - x) result -= m - x; else result += x;`, jo kabhi `m` se upar nahi jaata.

**Revision card:** `10^18` se neeche ki 2 values ka product `10^36` ho sakta hai, har 64-bit type se aage; C aur C++ me `(__int128)a * b % m` use karo, ya double-and-add: `b` ki bit 1 ho to `x` jodo, `x` double karo, `b` aadha karo; har jod `2 · 10^18` se neeche rehta hai.

**Jab modulus bada ho, to product dushman hai: ya to chaude type se uske liye jagah banao, ya use kabhi banao hi mat aur safe jod se khada karo.**

## Samasya

**`n` log hain, 2·10^9 tak, aur unme se har 2 log bilkul ek baar haath milate hain. Handshakes ki ginti chhapo, `n × (n − 1) / 2`. Product `n × (n − 1)` lagbhag 4·10^18 tak jaata hai, isliye use 64-bit box chahiye, aur 2 se division aakhir me aana chahiye.**

```text
Input:  4
Output: 6
```

`n` khud `int` me fit hota hai. Jawab aur usse pehle wala step nahi. Aur sabse natural "safe" rewrite, pehle aadha karna, saare inputs me se aadhon ke liye galat hai.

## Samasya samjho

Pehle shabd pakke karo. Handshake 2 alag logon ke beech hota hai. Joda "Asha aur Bilal" wahi handshake hai jo "Bilal aur Asha", isliye ek baar gina jaata hai. Koi apne aap se haath nahi milata. Har mumkin joda haath milata hai, aur sirf ek baar.

**Input.** Ek line me ek poora number `n`. Starter ne ise pehle hi `long long` (C, C++), `long` (Java) ya `BigInt` (JavaScript) me padh liya hai.

- Sabse chhota group n = 1 hai: ek akela vyakti, to 0 handshakes. Jawab 0 ho sakta hai.
- Sabse bada group n = 2·10^9 = 2000000000 hai. Ye ab bhi `int` me fit hota hai, jiski limit 2147483647 hai.

**Output.** Ek line me ek poora number: handshakes ki ginti.

**Process.** Statement formula `n × (n − 1) / 2` deta hai. Hum check karenge ki ye sahi hai, iske steps ka size dekhenge, aur steps ka order chunenge.

Code likhne se pehle numbers ka size dekho. n = 2·10^9 ke liye:

- `n − 1` 1999999999 hai.
- `n × (n − 1)` 3999999998000000000 hai, lagbhag 4·10^18.
- Jawab uska aadha hai: 1999999999000000000, lagbhag 2·10^18.

Ab limits se compare karo:

- `int`: lagbhag 2.1·10^9 tak. Product lagbhag 2 arab guna bada hai.
- JavaScript `Number`: 2^53 − 1, lagbhag 9·10^15, tak exact. Ab bhi bahut chhota.
- `long long` / `long`: lagbhag 9.2·10^18 tak. Product fit hota hai, lagbhag 2 guna jagah bachakar.

> **Note:** Jagah kam hai. 4·10^18, 64-bit limit ke aadhe se kam hai. Agar `n` 4·10^9 ho sakta, to product 1.6·10^19 hota aur `long long` bhi overflow ho jaata. Ye size check hamesha karo, tab bhi jab aap 64 bits chun chuke ho.

Aur `double` ka kya, jo 10^308 jitne bade numbers rakh sakta hai? Wo unhe sirf lagbhag rakhta hai. `double` lagbhag 15 se 16 sahi digits rakhta hai, aur hamare jawab me 19 digits tak hain. To `n * (n - 1) / 2.0` sahi size ka par galat aakhri digits wala number chhaapega, aksar `2e+18` jaise roop me. Ginti ke liye, jahan har ek unit maayne rakhti hai, 64-bit poore-number type sahi auzaar hai, decimal type nahi.

## Hal tak pahuncho

Chalo formula khud dhoondhte hain, chhote groups se.

**Udaharan 1:** n = 1 → 0

Kyun ye example? Ye sabse chhota group hai. Ek vyakti ke paas milne ko koi nahi. Jo formula yahan 1 de, jaise upar round kiya hua `n × n / 2`, wo galat hai.

**Udaharan 2:** n = 3 → 3

Kyun ye example? Ye handshakes wala sabse chhota odd group hai. Unhe A, B, C kaho. Jode A–B, A–C aur B–C hain: 3 handshakes. Ye "pehle aadha karo" wali galti pakdega: `3 / 2 * 2` 1 × 2 = 2 hai.

**Udaharan 3:** n = 4 → 6

Kyun ye example? Ye pehla sample hai. A, B, C, D ke saath jode A–B, A–C, A–D, B–C, B–D, C–D hain: 6. Inhe is order me likhna, "A ke baad wale sab ke saath A, phir B ke baad wale sab ke saath B", koi joda na chhootne aur na dohraane ka achha tareeka hai.

**Udaharan 4:** n = 65536 → 2147450880

Kyun ye example? Jawab 2147450880 `int` me fit hota hai, 2147483647 se bas neeche. Par product 65536 × 65535 = 4294901760 nahi hota. Jo program sochta hai "jawab fit hota hai, to `int` theek hai", wo yahan tootta hai, kyunki jawab se pehle wala step bahut bada hai.

Chhote groups ki table ye hai:

| n | handshakes | n × (n − 1) |
|---|---|---|
| 1 | 0 | 0 |
| 2 | 1 | 2 |
| 3 | 3 | 6 |
| 4 | 6 | 12 |
| 5 | 10 | 20 |

Aakhri column hamesha beech wale column ka bilkul 2 guna hai. Kyun? Ise dekhne ke 2 achhe tareeke hain.

**Tareeka 1: haath ke sire gino.** Har vyakti baaki sab `n − 1` logon se haath milata hai. To agar har vyakti apne handshakes gine, to ginti jud kar `n × (n − 1)` banti hai. Par har handshake me 2 log hain, isliye wo do baar gina gaya, dono me se har ek ne ek baar. 2 se divide karo, aur har handshake ek baar gina jaata hai: `n × (n − 1) / 2`.

**Tareeka 2: logon ko andar aane do.** Socho hall khaali hai aur log ek-ek karke aate hain. 1st vyakti 0 haath milata hai, kyunki koi wahan nahi. 2nd 1 haath milata hai. 3rd 2. Aakhri, n-th, `n − 1` milata hai. Koi do baar nahi gina jaata, kyunki har handshake tab hota hai jab 2 me se doosra vyakti andar aata hai. To total hai

```text
0 + 1 + 2 + ... + (n − 1)
```

Ise jaldi jodne ke liye sum ko aage se aur peeche se likho aur jodon me jodo: 0 + (n − 1), 1 + (n − 2), aur aise hi. Har joda `n − 1` banata hai, aur `n` numbers hain, to sum ki 2 copies `n × (n − 1)` banati hain. Ek copy `n × (n − 1) / 2` hai. Dono tareeke wahi formula dete hain, jo achha saboot hai ki ye sahi hai.

> **Note:** Jab ek hi cheez ko 2 alag tareekon se gin sako aur dono wahi formula dein, to formula par bharosa kar sakte ho. Ye "do baar gino" trick counting problems me baar baar aati hai.

**Observations.**

- Ginti n² / 2 ki tarah badhti hai. 10 guna zyada log matlab lagbhag 100 guna zyada handshakes.
- `n` aur `n − 1` me se ek hamesha even hai, kyunki wo ek doosre ke bagal me hain. To `n × (n − 1)` hamesha even hai, aur aakhir me 2 se divide karne par kabhi remainder nahi bachta.
- n ka jawab, n − 1 ka jawab plus `n − 1` hai: naya vyakti pehle se maujood sabko milta hai. Table se: 10 = 6 + 4.
- n = 2 ke liye formula 2 × 1 / 2 = 1 deta hai, aur n = 1 ke liye 1 × 0 / 2 = 0. To ye sabse chhote sizes par bhi chalta hai, bina kisi special case ke. Ise har baar check karo, kyunki sahi dikhne wale kai formulas n = 1 par toot jaate hain.

### Brute force

Brute force Tareeka 2 hai, computer se karwaya hua:

```text
total ← 0
FOR k FROM 1 TO n:
    total ← total + (k − 1)
PRINT total
```

Ispar bharosa karna aasaan hai, kyunki ye kahani copy karta hai. Par isme loop chahiye, jo course me baad me aata hai, aur ye n steps leta hai. n = 2·10^9 ke liye ye 2 arab steps hain, C++ me bhi kai second aur Python me bahut zyada dheema. Ye lagbhag das lakh tak ke groups par achha checker hai, aur hum ise aise hi use karte hain.

### Optimal

Formula use karo, 64-bit box me, division aakhir me:

```text
READ n                    (already in long long / long / BigInt)
pairs2 ← n × (n − 1)      (every handshake counted twice)
shakes ← pairs2 / 2       (exact: pairs2 is always even)
PRINT shakes
```

Order 2 wajah se maayne rakhta hai. Pehli, `*` aur `/` ki priority barabar hai aur wo left se right chalte hain, to `n * (n - 1) / 2` pehle poora product banata hai aur baad me aadha karta hai. Doosri, `n - 1` ke brackets zaroori hain: `n * n - 1 / 2` ka matlab `n × n − 0` hota, kyunki poore numbers me `1 / 2` 0 hai.

Har step apni 2 sides ke type me chalta hai. Kyunki `n` `long long` / `long` hai, `n - 1` bhi hai, product 64-bit hai, aur aadha karna bhi 64-bit hai.

**Ek galat mod: har jagah `int`.** "n `int` me fit hota hai, to main `int` use karunga." Tab `n * (n - 1)` `int` me nikalta hai. n = 46341 ke liye ye ab bhi sahi hai, jahan product 2147441940 hai. n = 46342 par ye tootta hai, jahan product 2147534622 hai, limit se bas aage. Sample n = 100000 ke liye product 9999900000 wrap hota hai, aur chhapi ginti bekaar hai. Na C++ chetavni deta hai, na Java.

**Ek aur galat mod: der se cast.** `int n;` aur phir `long long shakes = n * (n - 1) / 2;`. Left ka 64-bit box madad nahi karta. Right side pehle nikalti hai, `int` me, wrap hoti hai, aadhi hoti hai, aur tab jaakar toota value box me copy hota hai.

**Teesra galat mod: pehle aadha karo.** "Product bahut bada hai, to main pehle `n` ko aadha karunga: `n / 2 * (n - 1)`." Even n ke liye ye theek hai, kyunki `n / 2` exact hai. Odd n ke liye `n / 2` ek aadha gira deta hai. n = 5 ke liye ye 10 ki jagah 2 × 4 = 8 deta hai. n = 1999999999 ke liye ye lagbhag 10^9 se galat hai. Saare mumkin inputs me se aadhe odd hain, isliye ye bahut tests fail karta hai. Udaharan 3 ka 4 aur doosre sample ka 100000 dono even hain, isliye samples ise nahi pakadte.

**Chautha galat mod, JavaScript me.** Saada `Number` 3999999998000000000 ko sirf lagbhag rakhta hai. 2^53 − 1 ke aage, `Number` jin 2 numbers ko rakh sakta hai unke beech ka gap 1 se bada hai, isliye aakhri digits round ho jaate hain. `BigInt` use karo, `1n` aur `2n` jaise literals ke saath.

> **Note:** Agar kabhi jagah bachane ke liye pehle aadha karna hi pade, to us factor ko aadha karo jo even hai. `if` ke saath, jo baad ke chapter me aata hai, ye hai: jab n even ho, `(n / 2) * (n − 1)`; warna, `n * ((n − 1) / 2)`. Dono exact hain, aur sabse badi value khud jawab hai.

## Code likho

Code me kaam ki 2 lines hain. Submit se pehle ye check karo:

- Kya `n` `long long` (C, C++) ya `long` (Java) hai, taaki `n * (n - 1)` 64-bit ho?
- JavaScript me kya `n` `BigInt` hai, constants `1n` aur `2n` ke saath?
- Kya brackets hain: `n * (n - 1)`, `n * n - 1` nahi?
- Kya `/ 2` bilkul aakhri step hai?
- C me kya main `%lld` se chhaapta hoon?
- Python me kya maine `//` use kiya, taaki jawab `6` chhape, `6.0` nahi?
- Kya maine n = 1, n = 5, n = 46342, n = 65536 aur n = 1999999999 test kiye?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample n = 4 par dry-run karte hain.

[[visual:handshakes-dry-run]]

| Step | n | pairs2 | shakes | printed |
|---|---|---|---|---|
| read | 4 | – | – | – |
| product | 4 | 12 | – | – |
| halve | 4 | 12 | 6 | – |
| print | 4 | 12 | 6 | `6` |

Product wali row wo jagah hai jahan cheezein bigadti hain. n = 100000 ke liye ise 9999900000 dikhana chahiye. `int` box me ye uski jagah 1409965408 dikhati, wrap hone ke baad ki value. Phir halve wali row 704982704 dikhati, ek galat jawab jo bharosemand lagta hai. Overflow ka yahi khatra hai: galat number hamesha negative nahi hota.

Ek doosra trace sahi order ko pehle-aadha-karne se compare karta hai, odd n = 5 ke liye:

| Version | first step | second step | answer |
|---|---|---|---|
| halve last | 5 × 4 = 20 | 20 / 2 = 10 | 10 |
| halve first | 5 / 2 = 2 | 2 × 4 = 8 | 8 |

**Apne tests kaise chuno.** Aise formula problem ke liye 4 jagah se tests chuno. Sabse chhote inputs, n = 1 aur n = 2, formula ki neenv jaanchte hain. Chhote odd aur even inputs, jaise 3, 4 aur 5, rounding jaanchte hain. Har type ke kinare, yahan product ke liye 46341 aur 46342 aur jawab ke liye 65536 aur 65537, type jaanchte hain. Aur sabse bada input, 2·10^9, jaanchta hai ki 64 bits sach me kaafi hain. Chhote inputs ke expected jawab jode likh kar nikaal sakte ho, aur bade inputs ke Python se, jo kabhi overflow nahi hota.

**Time complexity (samay) kya hai?** O(1): ek subtraction, ek multiply aur ek division, n kuch bhi ho. Brute force O(n) hai.

**Space complexity kya hai?** O(1): 3 boxes.

**Dilchasp observations.**

- India me lagbhag 1.4·10^9 log hain. Agar sab ek doosre se ek baar haath milayein, to lagbhag 9.8·10^17 handshakes honge. Ek second me ek handshake ki raftaar se, isme lagbhag 3.1·10^10 saal lagenge.
- n = 46341 aakhri group hai jiska product `int` me fit hota hai, aur n = 46342 pehla jo tootta hai. Khud jawab ke liye aakhri safe group n = 65536 hai. Ye 2 kinare alag hain kyunki product jawab ka lagbhag 2 guna hai.
- Yahi formula aur bhi kai cheezein ginta hai: aisi league ke matches jahan har team baaki har team se ek baar khelti hai, n points ko jodne wali lines, ya project ke liye students ke jode.

**Aam galtiyan.**

- `int n`, ya `int` right side ke saath 64-bit jawab box.
- Pehle `n` ko aadha karna, jo odd n ke liye galat hai.
- Brackets bhool jaana: `n * n - 1 / 2`.
- JavaScript me saada `Number`, ya `BigInt` ko saade numbers ke saath milana (TypeError).
- C me `%lld` ki jagah `%d`.
- `n × n` ko jawab samajhna, jo har joda do baar ginta hai aur "apne aap se haath milana" bhi ginta hai.

> **Note:** Overflow se aaya galat jawab bilkul normal dikh sakta hai, jaise n = 100000 ke liye 704982704. Jawab ko kabhi "kya ye theek lagta hai" se mat parkho. Use size check se compare karo: 100000 logon ka jawab lagbhag 100000² / 2 = 5·10^9 hona chahiye.

**Related problems.** `chessboard-squares-big` is formula ka bada rishtedaar, `n × (n + 1) × (2n + 1) / 6`, use karta hai, usi "aakhir me divide" niyam ke saath. `gauss-sum-formula` 1 + 2 + ... + n jodta hai, jo Tareeka 2 ko ek se khiskaya hua hai.

**Interview follow-up.** "Agar n 10^10 tak ho sakta hai?" Tab `n × (n − 1)` lagbhag 10^20 hai, jo 64-bit limit paar karta hai, aur jawab, lagbhag 5·10^19, bhi signed 64-bit type me fit nahi hota. Aapko bada type chahiye: GCC me `__int128`, JavaScript me `BigInt`, ya Python ke bade integers. Ek doosra follow-up: "Har vyakti apne 2 logon ke parivaar ke alawa sabse haath milata hai." Tab parivaar wale handshakes ghatao: formula total deta hai, aur aap parivaaron ke `n / 2` handshakes hata dete ho. Poora gin kar mana kiya hua hissa ghatana ek aur aam trick hai.

**`n × (n − 1)` paane ke liye har handshake do baar gino, check karo ki wo 64 bits me fit hota hai, aur 2 se sirf bilkul aakhir me divide karo.**

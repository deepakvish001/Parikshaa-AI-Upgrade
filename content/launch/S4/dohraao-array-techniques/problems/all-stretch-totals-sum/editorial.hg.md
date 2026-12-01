## Samasya

**`n` integers `a[1..n]` diye hain (kuch negative ho sakte hain). Saare `n · (n + 1) / 2` daur `a[l..r]` ke totals jodo, aur us grand sum ko modulo 10^9 + 7 print karo, 0 se 10^9 + 6 tak ke number ki tarah.**

```
Input:
5
4 -1 3 -2 5

Output:
48
```

5 dino ke 15 daur hain. Unke totals 4, 3, 6, 4, 9 (din 1 se shuru), -1, 2, 0, 5 (din 2 se shuru), 3, 1, 6 (din 3 se shuru), -2, 3 (din 4 se shuru) aur 5 (akela din 5) hain. Inka jod `26 + 6 + 10 + 1 + 5 = 48` hai.

## Samasya samjho

Ye checkpoint problem hai, isliye statement tool ka naam nahi leta. Pehle theek se samajhte hain ki hum kya jodte hain, aur kya print karte hain.

**Daur** lagaatar dino ka koi bhi block hai, `l..r` jahan `l ≤ r`. `n` dino me 1-din ke daur ke `n` choices hain, 2-din ke daur ke `n - 1`, aur aise hi neeche `n` din ke 1 daur tak. Ye `n + (n - 1) + ... + 1 = n · (n + 1) / 2` daur hain. `n = 5` ke liye 15. `n = 2 · 10^5` ke liye lagbhag **2 · 10^10** daur.

Auditor un **sabke** totals jodta hai. To grand sum jodon ka jod hai: pehle har daur ka total, phir totals ka total.

Phir output ki baat. Grand sum bahut bada ho sakta hai, isliye hum use **modulo 10^9 + 7** print karte hain. Aur ye **negative** ho sakta hai, kyunki rakam negative ho sakti hai. Statement theek tay karta hai ki kaunsa number print karna hai: wo remainder `R` jisme `0 ≤ R < 10^9 + 7`. To -8 ka grand sum `1000000007 - 8 = 999999999` print hota hai, -8 kabhi nahi. Ye ganit wala remainder hai, aur ye C++ ya Java me negative numbers par `%` operator ka diya hua jawab **nahi** hai.

Kuch details jo code badalti hain:

- **Rakam negative ho sakti hai,** to daur ke totals aur grand sum negative ho sakte hain.
- **Jawab hamesha 0 aur 10^9 + 6 ke beech hai.**
- **Beech ke numbers bahut bade hain.** Hum dekhenge ki ek din lagbhag 10^19 jod sakta hai, jo 64-bit integer se zyada hai.

Hal ka dhaancha, hal jaanne se pehle:

```
read a -> find the grand sum of all stretch totals, reducing modulo 10^9 + 7 on the way -> print a value in 0..10^9 + 6
```

> **Note:** Jab statement kahe "ise modulo M print karo", to 2 baatein ek saath padho: asli value rakhne ke liye bahut badi hai, aur har beech ki value chhoti rakhni hai. Koi bhi loop likhne se pehle tay karo ki remainders kahan liye jaayenge.

### Input ke baare me sawaal

- Kitne din? **1 se 2 · 10^5 tak.**
- Ek rakam kitni badi? **-10^9 se 10^9 tak.**
- Kitne daur? **`n · (n + 1) / 2`, lagbhag 2 · 10^10 tak.** Hum unhe samay me list bhi nahi kar sakte, har ek ko jodna to door.

### Output ke baare me sawaal

- Kya grand sum negative ho sakta hai? **Haan.** Tab hum use 10^9 + 7 ke kisi multiple ke saath jod kar print karte hain jo use 0..10^9 + 6 me le aaye.
- Kya grand sum 0 na ho tab bhi jawab 0 ho sakta hai? **Haan,** jab grand sum 10^9 + 7 ka multiple ho. Hamare tests me theek 10^9 + 7 ka grand sum hai aur ek theek -(10^9 + 7) ka.
- Kya output unique hai? **Haan.** Range 0..10^9 + 6 use tay karti hai.

Ab pata hai kya nikaalna hai. Chalo raasta dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `4 -1 3 -2 5` → `48`.

**Kyun ye example?** Ye itna chhota hai ki saare 15 daur list ho sakein, isme faayde aur nuksaan mile hain, aur grand sum positive rehta hai, to hum modulo ke beech me aaye bina apni ginti check kar sakte hain.

**Example 2:** `-5 1` → `999999999`.

**Kyun ye example?** 3 daur ke total -5, -4 aur 1 hain, to grand sum -8 hai. Jawab `1000000007 - 8` hai. Jo program C++ ya Java me `%` par bharosa karta hai wo yahan -8 print karta hai.

**Example 3:** `1000000000 1000000000 1000000000` → `999999937`.

**Kyun ye example?** Grand sum 10^10 hai, 10^9 + 7 se bada, to remainder sach me maayne rakhta hai: `10^10 - 9 · 1000000007 = 999999937`. Ye size ki samasya ki taraf bhi ishaara karta hai: zyada dino ke saath har 10^9 kai guna zyada baar gina jaata hai.

Chalo Example 1 par din 1 se shuru karte hain aur daur ko unki shuruaat ke hisaab se list karte hain:

- Din 1 se shuru: `4`, `4 - 1 = 3`, `3 + 3 = 6`, `6 - 2 = 4`, `4 + 5 = 9`. Jod 26.
- Din 2 se shuru: `-1`, `2`, `0`, `5`. Jod 6.
- Din 3 se shuru: `3`, `1`, `6`. Jod 10.
- Din 4 se shuru: `-2`, `3`. Jod 1.
- Din 5 se shuru: `5`. Jod 5.

Grand sum: `26 + 6 + 10 + 1 + 5 = 48`. Dekho humne har daur shuru se nahi joda: fixed shuruaat ke liye har naya daur pichhla daur plus 1 aur din hai. Ye sabse bhole tareeke se pehle hi tez hai.

Ab isi list ko doosri taraf se dekho. Din 3 ki rakam, jo 3 hai, grand sum me kitni baar aayi? Wo har us daur me hai jo din 1, 2 ya 3 se shuru hota hai aur din 3, 4 ya 5 par khatam hota hai. Ye `3 · 3 = 9` daur hain. To din 3 grand sum me `3 · 9 = 27` jodta hai, chahe baaki kuch bhi ho. Ye soch pakad kar rakho: yahi poora hal hai.

### Brute force

Sabse seedha program statement ko shabd-ba-shabd follow karta hai: har daur ke liye uske din jodo, phir wo total jodo.

```
grand = 0
for l = 1 to n:
    for r = l to n:
        t = a[l] + ... + a[r]
        grand = grand + t
```

Ye O(n^3) hai: 2 · 10^10 daur, har ek 2 · 10^5 din tak lamba. Koi ummeed nahi.

Upar ke haath wale run ne pehla sudhaar dikhaya. Fixed `l` ke liye, `r` badhne ke saath ek **running total** rakho: daur `l..r` daur `l..r - 1` plus `a[r]` hai.

```
grand = 0
for l = 1 to n:
    run = 0
    for r = l to n:
        run = run + a[r]
        grand = grand + run
```

Yahi hamara `brute.py` hai, aur ye saaf sahi hai: ye har daur ko ek baar dekhta hai, aur `run` theek uska total hai. Ye har daur par 1 jod karta hai, to `n · (n + 1) / 2` kadam: **n = 2 · 10^5 ke liye lagbhag 2 · 10^10**. Lagbhag 10^9 simple kadam per second wale C++ ko bhi 20 seconds chahiye, aur limit 1 second hai. Hamare tests me ye program C++ me 30 seconds se zyada chala aur khatam nahi hua.

Wajah saaf hai: jawab daur ke baare me hai, aur wo lagbhag `n^2 / 2` hain. **Jo bhi hal har daur ko chhoota hai wo bahut dheema hai.** Hume unke saare totals ek ek daur dekhe bina jodne hain.

> **Note:** Agar jin cheezon par tum loop chalaoge (yahan, daur) unki ginti hi lagbhag 10^8 se upar hai, to loop ke andar koi chaal tumhe nahi bacha sakti. Tumhe badalna hoga ki loop kis par chalta hai.

### Optimal

Ab pattern pehchaante hain. Statement me ishaare:

- **Ishaara 1: "har daur ka total", phir "un saare totals ko jodo".** Saare subarrays par jod. Har rakam kai daur ke andar hai, aur grand sum use har ek ke liye ek baar jodta hai.
- **Ishaara 2: daur ki ginti lagbhag `n^2 / 2` hai, bahut zyada.** To hum daur par loop nahi chala sakte. Hum **dino** par loop chala sakte hain, jo sirf `n` hain.
- **Ishaara 3: jod ka order badla ja sakta hai.** Grand sum bas `a[i]` values ka ek bada dher hai. Hum dher ko daur ke bajaye din ke hisaab se group kar sakte hain.

Ye sab milkar **contribution technique** ki taraf ishaara karte hain: "har daur ke liye uske din jodo" ki jagah poochho "har din ke liye, kitne daur use rakhte hain?" Agar din `i` `c[i]` daur ke andar hai, to wo dher me `c[i]` baar aata hai, to:

```
grand sum = a[1] · c[1] + a[2] · c[2] + ... + a[n] · c[n]
```

To sab kuch `c[i]` ginne par aa jaata hai. Subarrays chapter me humne subarrays ko unke 2 siron se gina tha; yahan bhi wahi karte hain.

Daur `l..r` din `i` ko theek tab rakhta hai jab `l ≤ i ≤ r`. 2 sire **alag alag** chune jaate hain:

- Baayaan sira `l` dino `1, 2, ..., i` me se koi bhi ho sakta hai: **`i` choices**.
- Daayaan sira `r` dino `i, i + 1, ..., n` me se koi bhi ho sakta hai: **`n - i + 1` choices**.

Har jodi (baayaan sira, daayaan sira) ek alag daur deti hai jo din `i` ko rakhta hai, aur har aisa daur 1 jodi se aata hai. To

```
c[i] = i · (n - i + 1)          (days numbered 1..n)
```

0-based code me, jahan din `i` index `i` par 0 se `n - 1` tak hai, wahi ginti `(i + 1) · (n - i)` hai.

Chalo Example 1 par check karte hain, `n = 5` ke saath:

```
day i:      1    2    3    4    5
c[i]:       5    8    9    8    5      (1·5, 2·4, 3·3, 4·2, 5·1)
a[i]:       4   -1    3   -2    5
a[i]·c[i]: 20   -8   27  -16   25      sum = 48
```

48, saare 15 daur ki haath wali ginti jaisa. Counts ka jod bhi `5 + 8 + 9 + 8 + 5 = 35` hai, aur ye saare daur ki kul lambaai hai: lambaai 1 ke 5 daur, lambaai 2 ke 4, 3 ke 3, 4 ke 2, 5 ka 1, to `5 + 8 + 9 + 8 + 5 = 35`. Accha self-check.

Example 1 me din 3 se guzarne wale 9 daur ko ek chhoti table ki tarah dekhna madad karta hai. Rows baayein sire hain, columns daayein sire, aur har cell 1 daur hai:

```
            r = 3     r = 4     r = 5
l = 1       1..3      1..4      1..5
l = 2       2..3      2..4      2..5
l = 3       3..3      3..4      3..5
```

3 rows guna 3 columns 9 cells hain. `l = 4` wala koi cell nahi, kyunki din 3 ke baad shuru hone wala daur use nahi rakh sakta, aur isi wajah se `r = 2` wala koi cell nahi. Ye tasveer chhote roop me ginti ka saboot hai: din `i` se guzarne wale daur `i` rows aur `n - i + 1` columns ka poora rectangle banate hain.

Ek doosra check bhi hai jise kisi example ki zaroorat nahi. Agar har rakam 1 ho, to har daur ka total uski lambaai hai, aur grand sum saare daur ki kul lambaai hai. Hamara formula kehta hai ki ye `c[1] + c[2] + ... + c[n]` hai. `n = 5` ke liye upar humne 35 paaya. Kul lambaai ka jaana-maana closed form `n · (n + 1) · (n + 2) / 6` hai, aur `5 · 6 · 7 / 6 = 35`. 2 milte hain, to counts sahi hain.

`c[i]` ki shape dekho: dono siron par chhoti, beech me sabse badi. Din 1 aur din `n` har ek sirf `n` daur me hain, par beech wala din lagbhag `n^2 / 4` me. `n = 2 · 10^5` ke saath ye lagbhag **10^10 daur** hai.

**Ye sahi kyun hai?** Grand sum, saare daur par, unke dino ke jod ka jod hai. Isme har term koi `a[i]` hai, jo din `i` rakhne wale har daur ke liye ek baar gina gaya. Finite jod ko din ke hisaab se dobara group karne se wo nahi badalta. Din `i` theek `i · (n - i + 1)` daur me hai, 2 siron ke alag alag chunaav se. To grand sum `Σ a[i] · i · (n - i + 1)` ke barabar hai.

Ab arithmetic, jahan se zyaadatar galat jawab aate hain.

**Size.** Ek term `a[i] · c[i]` size me `10^9 · 10^10 = 10^19` ho sakta hai. Sabse badi 64-bit signed value lagbhag `9.2 · 10^18` hai. To terms jodne se pehle hi ek akela term overflow kar sakta hai. Hume guna karne se **pehle** ghataana hoga:

```
k = c[i] mod M          (c[i] is below 10^11, so it fits in 64 bits; k < M)
v = a[i] mod M, moved into 0..M - 1
term = v · k            (both below M, so the product is below 1.1 · 10^18: safe)
total = (total + term) mod M
```

Dono factors `M = 10^9 + 7` se chhote hain, to unka product lagbhag `1.0 · 10^18` se chhota hai, jo fit hota hai. Aur `total + term` `2 · 10^18` se neeche rehta hai, jo bhi fit hota hai.

**Sign.** C++ aur Java me `-5 % 1000000007` `-5` hai, `1000000002` nahi. `%` operator baayein taraf ka sign rakhta hai. To negative rakam negative `v` deti hai, aur aakhri `total` negative ho sakta hai. Ilaaj jaana-maana 1-liner hai:

```
v = (a[i] % M + M) % M
```

`a[i] % M` `-(M - 1)..M - 1` me hai, `M` jodne se ye `1..2M - 1` ban jaata hai, aur aakhri `% M` ise `0..M - 1` me le aata hai. Jab har `v` `0..M - 1` me ho, to har `total` bhi `0..M - 1` me rehta hai. Python alag hai: positive `M` ke liye uska `%` pehle se `0..M - 1` me value deta hai, isiliye Python reference seedha `a[i] % MOD` likh sakta hai.

Chalo is arithmetic ke saath Example 2 chalaate hain. `n = 2`, `a = -5 1`, `M = 1000000007`.

- Din 1: `c = 1 · 2 = 2`. `v = (-5 % M + M) % M = 1000000002`. `term = 1000000002 · 2 = 2000000004`. `total = 2000000004 % M = 999999997`.
- Din 2: `c = 2 · 1 = 2`. `v = 1`. `term = 2`. `total = (999999997 + 2) % M = 999999999`.

Hum 999999999 print karte hain, jo range me khiskaaya hua `-8` hai. `+ M` wale ilaaj ke bina din 1 `total = -10` deta, din 2 `-8`, aur hum -8 print karte.

Ab lalchaane wale galat mod.

Pehla hai ginti. 0-based code me ye sochna natural hai ki "din `i` se pehle `i` din hain, to baayein `i` choices". **Par ye galat jawab deta hai!** Baayaan sira khud din `i` bhi ho sakta hai. `i · (n - i)` ke saath pehle din ko 0 daur milte hain aur wo poori tarah chhoot jaata hai. Example 1 par counts 0, 4, 6, 6, 4 ban jaate hain aur program 48 ki jagah 22 print karta hai. Seekh: sire ke choices din ko **shaamil karke** gino, aur `n = 1` jaise chhote case par check karo, jahan jawab `a[1]` hona chahiye.

Doosra galat mod hai sab kuch 64-bit me nikaalna aur remainder sirf ek baar, aakhir me, lena. Samples par ye chal jaata hai, kyunki numbers chhote hain. Par 10^9 ke 7 · 10^4 dino ke saath beech ke terms har ek lagbhag `10^9 · 1.2 · 10^9 = 1.2 · 10^18` hain, aur unka jod loop khatam hone se bahut pehle `9.2 · 10^18` paar kar jaata hai. Java me `long` chupchaap wrap ho jaata hai. C++ me signed overflow undefined behaviour hai. Dono tarah aakhri remainder kachra hai. Seekh: jab statement "modulo" kahe, to remainder loop ke **andar** lo, har guna aur jod ke baad.

Teesra galat mod hai C++ ya Java me negative numbers ke saath `%` par bharosa karna, jaisa upar dikhaya. Ye -8 jaise negative "remainders" print karta hai.

> **Note:** C++ aur Java me jab bhi `x` negative ho sakta ho, `((x % M) + M) % M` likho. Python me `x % M` pehle se `0..M - 1` me hai. In 2 niyamon ko mila dena modular problems par "wrong answer" ki sabse aam wajahon me se ek hai.

Ek aur O(n) raasta bhi hai, **prefix sums** ke saath. Daur `l..r` ka total `pre[r] - pre[l - 1]` hai. Fixed `r` ke liye, 1 se `r` tak saare `l` par jod `r · pre[r] - (pre[0] + pre[1] + ... + pre[r - 1])` hai. Prefix sums ka running sum rakhne se har `r` O(1) me milta hai, to poora grand sum O(n) me. Ye sahi bhi hai aur tez bhi, par isme 2 running sums aur modulo ke saath zyada saavdhaani chahiye. Contribution formula chhota hai aur isme galti mushkil hai. Example 1 par prefix sums `0 4 3 6 4 9` hain. `r = 3` ke liye: `3 · pre[3] - (pre[0] + pre[1] + pre[2]) = 18 - 7 = 11`, jo din 3 par khatam hone wale 3 daur (6, 2 aur 3) ka jod hai. Har `r` ke liye ye karne se `4 + 2 + 11 + 3 + 28 = 48` milta hai, wahi jawab.

**C++: har din ka contribution, dono remainders theek karke.**

```cpp
const long long MOD = 1000000007LL;
long long total = 0;
for (int i = 0; i < n; i++) {
    long long k = (long long)(i + 1) * (n - i) % MOD;
    long long v = (a[i] % MOD + MOD) % MOD;
    total = (total + v * k) % MOD;
}
cout << total << "\n";
```

Cast `(long long)(i + 1)` maayne rakhta hai: `int` me `(i + 1) * (n - i)` 10^10 tak hota aur `k` tak pahunchne se pehle hi overflow ho jaata.

**Java: wahi `long` ke saath.**

```java
final long MOD = 1000000007L;
long total = 0;
for (int i = 0; i < n; i++) {
    long k = (long) (i + 1) * (n - i) % MOD;
    long v = (a[i] % MOD + MOD) % MOD;
    total = (total + v * k) % MOD;
}
System.out.println(total);
```

Java me int overflow defined hai (wo wrap hota hai), to `(long)` cast ke bina program crash nahi karta, bas beech ke dino ke liye galat ginti nikaalta.

## Code likho

Agar formula saaf hai, to code ek hi loop hai. Pehle sanity checks:

- Kya 0-based `i` ke liye ginti `(i + 1) · (n - i)` hai, taaki din 0 aur din `n - 1` ko `n` daur milein?
- Kya ginti 64 bits me nikli (guna se pehle cast)?
- Kya har rakam guna hone se pehle `0..M - 1` me khiskaai gayi?
- Kya guna ke waqt dono factors `M` se chhote hain, taaki product 64 bits me fit ho?
- Kya remainder loop ke andar liya gaya, sirf aakhir me nahi?
- Kya print hui value `0..10^9 + 6` me hai, negative grand sum ke liye bhi?

[[code-tabs]]

Saare 5 programs har din ke liye `a[i] · (i + 1) · (n - i)` jodte hain, modulo 10^9 + 7. C++, Java aur C 64-bit integers use karte hain aur pehle dono factors ghataate hain. JavaScript numbers sirf 2^53 tak exact hain, lagbhag 9 · 10^15, aur `v · k` 10^18 tak pahunch sakta hai, isliye JavaScript program arithmetic ke liye `BigInt` use karta hai. Python integers kabhi overflow nahi hote, aur Python ka `%` pehle se non-negative hai. Java `In` reader se padhta hai, kyunki `Scanner` se 2 · 10^5 numbers dheeme honge.

## Jaancho aur seekho

Chalo Example 1 par code chalaate hain aur har din ka hissa judte dekhte hain.

[[visual:every-stretch-dry-run]]

Counts 5, 8, 9, 8 aur 5 hain. Hisse 20, -8, 27, -16 aur 25 hain, aur total 20, 12, 39, 23, 48 chalta hai. Hum 48 print karte hain, saare 15 daur haath se list karne jaisa.

**Time complexity:** O(n). Dino par 1 pass, har din par gine-chune guna aur remainders. `n = 2 · 10^5` ke liye ye lagbhag 2 · 10^5 kadam hain, jabki running-total brute force ko lagbhag 2 · 10^10.

**Space complexity:** rakam rakhne ke liye O(n), ya O(1) extra agar har rakam padhte waqt use ho, jaisa C program karta hai.

Dilchasp baatein:

- **Saare subarrays par jod asal me elements par jod hai.** Gino ki har element kitne subarrays me hai, aur guna karo.
- **Ginti 2 alag alag choices ka product hai:** `i` baayein sire aur `n - i + 1` daayein sire (1-based).
- **Beech ke elements sabse bhaari hain,** lagbhag `n^2 / 4` baar, isiliye numbers itne bade ho jaate hain.
- **"Modulo" matlab "chalte chalte ghatao".** Asli value aur akele terms bhi 64 bits me fit nahi hote.
- **`%` ka sign bhasha ka niyam hai,** ganit ka nahi. C++ aur Java sign rakhte hain; Python nahi.
- **Dino ka order bahut maayne rakhta hai.** Ek badi rakam ko aakhir se beech me le jaane par uska vazan lagbhag `n / 4` guna ho jaata hai, to wahi rakam alag order me bahut alag grand sum deti hai.

Humne kaise test kiya:

- Brute force, har daur par running total ke saath, ne har chhota test check kiya.
- Tests jinka grand sum negative hai (saari rakam negative, ya beech me badi negative), negative remainder pakadte hain.
- 10^9 ke 7 · 10^4 dino wale tests remainders ke bina wale jod ko 2^63 paar karwaate hain aur "sirf aakhir me mod" wala program pakadte hain.
- Tests jinka grand sum theek 10^9 + 7 ya -(10^9 + 7) hai, unhe 0 print karna chahiye.
- 1-din wale tests, jahan jawab khud rakam hai, `i · (n - i)` wali ginti pakadte hain, jo 0 deti hai.
- `n = 2 · 10^5` wale tests brute force se lagbhag 2 · 10^10 kadam karwaate hain.

Agli baar timed test me ye pattern kaise pehchaano:

- **"saare subarrays par" ya "har daur" plus "jodo", "sum" ya "gino"** → subarrays par loop mat chalao; poochho har element kya yogdaan deta hai.
- **"modulo 10^9 + 7"** → asli jawab fit nahi hota; har guna aur jod ke baad ghatao.
- **negative values plus modulus** → `%` likhne se pehle sign ka ilaaj socho.
- **`n` tak ki 2 gintiyon ka product** → ye lagbhag `n^2 / 4` tak pahunchta hai, to ise 64 bits me nikaalo.

Kuch chhote edge tests, unke jawab nikaal kar:

- `n = 1`, rakam -1: akele daur ka total -1 hai, to hum `1000000007 - 1 = 1000000006` print karte hain.
- `n = 1`, rakam -10^9: hum `1000000007 - 1000000000 = 7` print karte hain.
- `n = 2`, rakam `1 -1`: daur ke total 1, 0 aur -1 hain, to grand sum 0 hai.
- `n = 3`, rakam `333333333 2 0`: counts 3, 4 aur 3 hain, to grand sum `999999999 + 8 + 0 = 1000000007` hai, theek modulus, aur hum 0 print karte hain.
- `n = 3`, rakam `-333333333 -2 0`: grand sum theek `-1000000007` hai, aur hum phir 0 print karte hain, -0 nahi aur 1000000007 nahi.

Aam galtiyan:

- 0-based din `i` se guzarne wale daur `i · (n - i)` ginna.
- `(i + 1) * (n - i)` 32-bit me nikaalna.
- Kisi ko ghataaye bina `a[i]` ko ginti se guna karna.
- Remainder sirf aakhir me lena.
- C++ ya Java ke `%` se negative remainder print karna.
- Saare daur par loop chalaana.
- Rakam `int` me padhna aur `a[i] * (i + 1) * (n - i)` likhna, to pehla product kuch bhi 64-bit hone se pehle 32 bits me nikalta hai.

Is chapter ke related problems: `stretch-peak-in-band-count` (ek aur "saare daur par ginti" wala sawaal, jahan hum totals jodne ki jagah ek property wale daur ginte hain), `product-without-own-mod` (har kadam par saavdhaani wala aur modular arithmetic), aur `row-col-total-match` (ek baar precompute, phir sasta jawab).

Interview follow-ups:

- **Agar theek `k` lambaai wale saare daur ke totals ka jod chahiye to?** Tab din `i` aise `min(i, k, n - i + 1, n - k + 1)` daur me hai (1-based); wahi contribution idea us ginti ke saath chalta hai.
- **Agar `i < j` wali har jodi `a[i] · a[j]` ke products ka jod chahiye to?** Pichhli values ka running sum rakho: `a[j]` `a[j] · (a[1] + ... + a[j - 1])` deta hai. Wahi soch: har element ka hissa, O(n) me.
- **Agar saare daur ke maximums ka jod chahiye to?** Tab har element ka hissa hai "kitne daur me main maximum hoon", jiske liye har taraf sabse paas wala bada element chahiye. Iske liye stack lagta hai, jo course me aage aata hai.
- **Agar modulus prime na ho, ya modulus hi na ho aur jawab exact chahiye to?** Contribution formula wahi hai; exact jawab ke liye 128-bit ya big integers chahiye, kyunki grand sum lagbhag 10^24 tak pahunch sakta hai.
- **Agar saare daur ke totals ka average chahiye, modulo 10^9 + 7 exact fraction ki tarah?** Grand sum ko `n · (n + 1) / 2` se bhaag do. Prime modulo bhaag ke liye modular inverse chahiye, jo course me aage number theory ke saath aata hai; grand sum khud theek wahi hai jo humne yahan nikaala.
- **Agar sawaalon ke beech rakam badle to?** `a[i]` ko `d` se badalne par grand sum `d · i · (n - i + 1)` se badalta hai, O(1) me.

**Revision card:** 0-based `a[i]` `(i + 1) · (n - i)` daur me hai; jawab `= Σ a[i] · (i + 1) · (n - i)`; guna se pehle `k` aur `v = (a[i] % M + M) % M` ghatao, har kadam remainder; O(n).

**Jab cheezein dekhne ke liye bahut zyada hon, to sawaal palat do: poochho ki har chhota tukda kitni baar use hota hai, aur tukde jodo.**

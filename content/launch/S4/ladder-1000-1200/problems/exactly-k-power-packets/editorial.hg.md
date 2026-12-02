## Samasya

**`n` grams aur ek number `k` diya hai, chai ko theek `k` aise pouches me pack karo jinke vazan powers of two hon (1, 2, 4, 8, ...), bina kuch bachaaye. 1 packing ko sizes aur counts ki list ki tarah print karo, ya `NO`. `n` aur `k` 10^9 tak hain, aur 1000 tak orders hain.**

```
Input:
4
9 4
8 1
5 6
3 1

Output:
YES
3
1 1
2 2
4 1
YES
1
8 1
NO
NO
```

4 pouches me 9 grams ke liye `1 + 2 + 2 + 4 = 9` chalta hai. 5 grams ke liye 6 pouches bahut zyada hain, kyunki har pouch me kam se kam 1 gram hai. 3 grams ke liye 1 pouch bahut kam hai, kyunki 3 power of two nahi.

## Samasya samjho

Ye output me ek mod wali construction problem hai. Chalo pehle samjhte hain ki sahi packing kya hai, phir ye ki output `k` numbers ki list ki jagah "size aur count" ki tarah kyun likha jaata hai.

Packing `k` numbers ka ek multiset hai. Har ek power of two hai: `1 = 2^0`, `2 = 2^1`, `4 = 2^2`, aur aise hi. Unka jod `n` hai. Kram se fark nahi padta, aur sizes dohra sakte hain: `2 + 2 + 2 = 6` 2 grams ke 3 pouches hain.

Ab output. `k` 10^9 ho sakta hai. 10^9 numbers print karna lagbhag 2 GB text hoga, namumkin. To output barabar pouches ko group karta hai: "size 1, count 10^9" 1 line hai. Kyunki 10^9 tak sirf 30 powers of two hain (`2^0` se `2^29` tak), kisi bhi packing me zyada se zyada 30 alag sizes hain, to har order ka output zyada se zyada lagbhag 32 lines hai. **Output format pehle hi ishaara deta hai ki hume har size ki ginti me sochna chahiye, akele pouches me nahi.**

Details jo output tay karti hain:

- **Theek `k` pouches.** Zyada se zyada nahi, kam se kam nahi.
- **Koi chai nahi bachti.** Vazan ka jod theek `n` hai.
- **Har pouch kam se kam 1 gram ka hai.** 0 power of two nahi.
- **Koi bhi sahi packing maani jaati hai.** Checker niyam test karta hai, to hum jo packing sabse aasaan bane wahi bana sakte hain.
- **Jab na ho sake to `NO`.**

Hal ka dhaancha, hal jaanne se pehle:

```
for each order: decide if k pouches are possible -> if not, NO -> else build counts per size -> print the sizes with counts
```

### Input ke baare me sawaal

- Kitne orders? **1000 tak.**
- `n` aur `k` kitne bade? **Har ek 10^9 tak.** To `k` ke anupaat wala koi bhi kaam bahut dheema hai.
- Kya `k` `n` se bada ho sakta hai? **Haan,** aur tab jawab `NO` hi hona chahiye, kyunki `k` pouches kam se kam `k` grams ke hain.
- Kya `k` 1 ho sakta hai? **Haan.** Tab `n` khud power of two hona chahiye.

1 bits ko ek baar haath se ginna madad karta hai. 9 hai `1001`, 2 ones. 12 hai `1100`, 2 ones. 1023 lagaatar 10 ones hai, `1111111111`, kyunki `1023 = 2^10 - 1`. Aur 10^9 ke binary me 13 ones hain, isiliye teesre sample ka order `1000000000 13` kisi todne ki zaroorat nahi rakhta: uska binary roop pehle se 13 pouches hai.

### Output ke baare me sawaal

- Kya jawab unique hai? **Nahi.** 3 pouches me 6 grams ke liye `2 2 2` aur `1 1 4` dono chalte hain.
- Har order ki kitni lines? **Zyada se zyada 1 + 1 + 30.**
- Kya sizes kram me hone chahiye? **Nahi,** par wo ek doosre se alag hone chahiye, to har size 1 line par aata hai.

> **Note:** Jab output bahut bada ho sakta hai (yahan `k` numbers, `k` 10^9 tak), problem setter aksar ek chhota kiya hua format deta hai. Wo format socha hua hal ka mazboot ishaara hai: yahan "har size ke kitne pouches" ke saath kaam karo, akele pouches ke saath nahi.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Statement kisi technique ka naam nahi leta. Clues: **"1, 2, 4, 8, 16, ... grams"** powers of two ki list hai, jo binary hai. **"Theek `k`"** aur **"koi bhi print karo"** kehte hain constructive: possible `k` ki exact range dhoondho, phir 1 jawab banao. **10^9 tak ka `k`** kehta hai ki banana thok me hona chahiye, har kadam par kai pouches. Binary aur 1 bits ki ginti S4 ke bit manipulation basics chapter se aati hai, 1 sahi jawab banana S4 ke constructive basics chapter se, aur "pehle sabse bada lo" S4 ke greedy basics chapter se.

Chalo pehle examples nikaalte hain.

**Example 1:** `n = 9, k = 4` → `1 + 2 + 2 + 4`.

**Kyun ye example?** 9 binary me `1001` hai: sabse kam pouches 2 hain (`8 + 1`). Hume 2 aur chahiye, to pouches todne padenge, aur doosra todna pehle todne ke ek aadhe par hai. Jo hal har size ko sirf ek baar todta hai wo yahan fail hota hai.

**Example 2:** `n = 5, k = 6` → `NO`, aur `n = 3, k = 1` → `NO`.

**Kyun ye example?** Ye fail hone ke 2 alag tareeke dikhata hai: bahut zyada pouches (`n` se zyada) aur bahut kam (binary ke 1s se kam). Hal ko dono check karne chahiye.

**Example 3:** `n = 4, k = 4` → `1 + 1 + 1 + 1`.

**Kyun ye example?** 4 ek akela pouch hai. 4 pouches tak pahunchne ke liye hum 4 ko `2 + 2` me todte hain, phir **dono** 2s ko `1 + 1` me. Jo loop sizes par chhote se bade ki taraf chalta hai wo naye 2s todne kabhi waapas nahi aata.

Chalo index 0 se shuru karke pouches ki sabse chhoti aur sabse badi sambhav ginti ke baare me sochte hain.

**Sabse kam pouches.** Har number ka theek 1 binary roop hai, aur wo alag powers of two ka jod hai, har 1 bit ka 1. 9 = `1001` ke liye ye `8 + 1` hai, 2 pouches. Kya isse kam me ho sakta hai? Agar 2 pouches ka size same `s` hota, to hum unhe `2s` ke 1 pouch me jod sakte, 1 pouch kam ke saath. Ise dohraate hue, koi bhi packing tab tak jodi ja sakti hai jab tak saare sizes alag na ho jaayein, aur alag powers of two ka jod theek binary roop hai. Jodna sirf ginti ghataata hai. To **sabse kam pouches `n` ke binary roop me 1s ki ginti hai**, jise popcount kehte hain.

**Sabse zyada pouches.** Har pouch me kam se kam 1 gram hai, to zyada se zyada `n` pouches. Aur 1 gram ke `n` pouches wahan pahunchte hain. To **sabse zyada `n` hai.**

**Beech ka sab kuch.** `s ≥ 1` ke saath `2s` size ka ek pouch lo aur use `s` ke 2 pouches me todo. Vazan same rehta hai aur ginti theek 1 badhti hai. Binary roop se shuru karke, jab tak koi pouch 1 gram se bada hai, hum 1 pouch jod sakte hain. Jab har pouch 1 gram ka ho, hamare paas `n` pouches hain. To **popcount(`n`) se `n` tak ki har ginti tak pahuncha ja sakta hai**, ek baar me 1 todna.

Observations:

- **Theek tab mumkin jab `popcount(n) ≤ k ≤ n`.** Dono seemaayein asli hain: popcount se neeche kuch nahi chalta, `n` se upar kuch nahi chalta.
- **Hume theek `k - popcount(n)` todne chahiye.** Har todna 1 pouch jodta hai, chahe kaunsa pouch todein.
- **1 gram se bada koi bhi pouch toda ja sakta hai.** To hum todne ka kram aazaadi se chun sakte hain, bas kaam khatam hone se pehle 1 se bade pouches khatam na hon.
- **Agar pehle bade pouches todein, to aadhe abhi bhi bade hain aur phir toote ja sakte hain.** Upar se todna sabse zyada options khule rakhta hai.

Ek chhoti table range ko dikhaati hai. `n = 6` ke liye, binary `110`, popcount 2:

- `k = 2`: `2 + 4`, binary roop.
- `k = 3`: `2 + 2 + 2`, 4 todne ke baad.
- `k = 4`: `1 + 1 + 2 + 2`, 2s me se 1 todne ke baad.
- `k = 5`: `1 + 1 + 1 + 1 + 2`.
- `k = 6`: `1 + 1 + 1 + 1 + 1 + 1`.

`k = 1` fail hota hai kyunki 6 power of two nahi, aur `k = 7` fail hota hai kyunki 7 pouches ko kam se kam 7 grams chahiye. 2 se 6 tak har `k` chalta hai, har ek pichhle se 1 todne ke baad.

Chalo Example 1, `n = 9, k = 4`, se check karte hain. popcount(9) = 2, aur `2 ≤ 4 ≤ 9`, to mumkin hai, `4 - 2 = 2` todne ke saath. 8 ko `4 + 4` me todo: pouches `4, 4, 1`. Ek 4 ko `2 + 2` me todo: pouches `4, 2, 2, 1`. Ye 4 pouches aur 9 grams hain.

### Brute force

Seedha tareeka wahi karta hai jo observations kehte hain, ek baar me 1 todna:

```
start with the binary form of n (popcount pouches)
if k < popcount or k > n: print NO
while the number of pouches < k:
    take the largest pouch, cut it into 2 halves
print the pouches grouped by size
```

Upar ke tark se ye sahi hai: jab `k ≤ n`, jab tak hamare paas `k ≤ n` se kam pouches hain, sab 1 gram ke nahi, to sabse bada pouch kam se kam 2 hai aur toda ja sakta hai.

Ye kitna dheema hai? Ye `k - popcount(n)` todne karta hai, aur har todne ko sabse bada pouch dhoondhna hai. Heap ke saath ye har todne par `O(log k)` hai. Har size ki ginti wali table ke saath ye har todne par 31 sizes tak ka scan hai. Dono tarah todne ki ginti hi samasya hai: `n = 10^9` aur `k = 10^9` ke liye hume lagbhag 10^9 todne chahiye. Humne count-table version C++ me naapa: us 1 order ke liye lagbhag 11 seconds. Hamare tests me 1 input me aise 1000 orders hain. Limit 1 second hai. Chhote `k` par heap version hamara `brute.py` hai.

### Optimal

Dheema hissa todne ko ek ek karke karna hai. Par ek hi size par saare todne same hain: agar `2^j` grams ke `cnt[j]` pouches hain aur hume abhi `need` todne chahiye, to hum unme se `x = min(cnt[j], need)` **ek saath** tod sakte hain. Ye `x` pouches ko size `2^j` se hata kar size `2^(j-1)` ke `2x` pouches banata hai, aur kul `x` pouches jodta hai.

To hum har size ke pouches ki ginti wala array `cnt[0..30]` rakhte hain, use binary roop se shuru karte hain, aur sizes par **upar se neeche** chalte hain:

```
need = k - popcount(n)
for j = 30 down to 1, while need > 0:
    x = min(cnt[j], need)
    cnt[j] = cnt[j] - x
    cnt[j - 1] = cnt[j - 1] + 2x
    need = need - x
```

`min(cnt[j], need)` kyun, seedha saara `cnt[j]` kyun nahi? Kyunki ye loop sirf todta hai, kabhi jodta nahi. Agar hum zaroorat se zyada pouches todein, to ginti `k` paar kar jaati hai aur loop me kuch bhi use waapas nahi la sakta. Minimum lene ka matlab hai ki jab abhi kai todne chahiye to is size par sab tod do, aur jab kuch hi chahiye to theek gayab wali ginti, aur phir loop khatam.

Upar se neeche kyun? Size `2^j` ke aadhe size `2^(j-1)` par aate hain, jo loop agla dekhta hai. To wo usi pass me phir toote ja sakte hain. Size 2^30 se size 2 tak neeche chalte hue har size ek baar dekha jaata hai, kul 30 kadam.

Kya loop hamesha `need = 0` ke saath khatam hota hai jab `k ≤ n`? Maan lo wo level `j` tak pahunchta hai aur wahan har pouch todta hai: ye tab hota hai jab `cnt[j] ≤ need`. Loop level 1 paar karne ke baad saari chai 1-gram pouches me hai, unme se `n`, to kul kiye gaye todne `n - popcount(n)` hain. Kyunki `need = k - popcount(n) ≤ n - popcount(n)`, loop ke paas kaafi todne hain, aur jaise hi `need` 0 hota hai wo todna band kar deta hai.

Chalo Example 1, `n = 9, k = 4`, chalaate hain. Binary `1001`: `cnt[3] = 1`, `cnt[0] = 1`, baaki 0. popcount 2, `need = 2`.

- Levels 30 se 4: `cnt[j] = 0`, todne ko kuch nahi.
- Level 3 (8 grams): `x = min(1, 2) = 1`. Ab `cnt[3] = 0`, `cnt[2] = 2`, `need = 1`.
- Level 2 (4 grams): `x = min(2, 1) = 1`. Ab `cnt[2] = 1`, `cnt[1] = 2`, `need = 0`.
- `need = 0`, ruko.

Counts hain: 1 ka 1 pouch, 2 ke 2 pouches, 4 ka 1 pouch. Hum `YES`, `3`, phir `1 1`, `2 2`, `4 1` print karte hain.

Aur Example 3, `n = 4, k = 4`. `cnt[2] = 1`, popcount 1, `need = 3`.

- Level 2: `x = min(1, 3) = 1`. `cnt[2] = 0`, `cnt[1] = 2`, `need = 2`.
- Level 1: `x = min(2, 2) = 2`. `cnt[1] = 0`, `cnt[0] = 4`, `need = 0`.

1 gram ke 4 pouches. Level 2 par bane 2 aadhe usi pass me level 1 par phir toote.

Ab ek bada, doosre sample ka pehla order, `n = 10, k = 10`. Binary `1010`: `cnt[3] = 1`, `cnt[1] = 1`, `need = 8`.

- Level 3: `x = 1`. `cnt[2] = 2`, `need = 7`.
- Level 2: `x = 2`. `cnt[1] = 1 + 4 = 5`, `need = 5`.
- Level 1: `x = 5`. `cnt[0] = 10`, `need = 0`.

1 gram ke 10 pouches, 8 todne ki jagah 3 kadmon me mile. `k = 10^9` ke liye bhi loop zyada se zyada 30 kadam leta hai.

**Ye sahi kyun hai?** Check `popcount(n) ≤ k ≤ n` theek wahi shart hai jisme packing maujood hai, jaise upar dikhaya. Jab ye sach hai, loop kul `k - popcount(n)` akele todne karta hai (groups me), har ek `2s` ke pouch ko `s` ke 2 pouches me badalta hai, jo vazan `n` rakhta hai aur 1 pouch jodta hai. Iske todne kabhi khatam nahi hote, kyunki sab todne se `n - popcount(n) ≥ need` todne milte. To ye theek `k` power-of-two size ke pouches ke saath khatam hota hai jinka jod `n` hai, jo hum print karte hain.

Ab lubhaane wale galat mod.

Pehla hai sirf 1 seema check karna. Learner sochta hai "har pouch me kam se kam 1 gram, to `k ≤ n`", aur wahin ruk jaata hai. `9 4` par ye chalta hai. **Par ye galat jawab deta hai!** `3 1` ke liye `1 ≤ 3`, to program `YES` kehta hai aur binary roop `1 + 2` print karta hai, jisme 2 pouches hain, 1 nahi. Doosra learner popcount yaad rakhta hai par `k ≤ n` bhool jaata hai, aur `5 6` ke liye saare 5 grams 1-gram pouches me rakh kar `YES` print karta hai, phir bhi 1 pouch kam. Seekh: range ke 2 sire hote hain, aur har ek ko apna check chahiye.

Doosra hai sizes par chhote se bade ki taraf chalna. 1 gram se shuru karke upar jaana natural lagta hai. Size 2 par ye todta hai, aadhe size 1 par aate hain, phir ye size 4 par jaata hai. Jab ye size 4 par todta hai, naye aadhe size 2 par aate hain, jo ye pehle hi paar kar chuka. `4 4` ke liye ye 4 ko `2 + 2` me todta hai, phir loop `need = 2` ke saath khatam hota hai, aur ye `NO` print karta hai, jabki `1 + 1 + 1 + 1` chalta hai. Loop ki disha maayne rakhti hai kyunki todne agle chhote size ko bharte hain.

> **Note:** Jab koi operation maatra ko ek level se agle neeche wale level par le jaata hai, levels ko upar se neeche process karo. Tab jo kuch kisi level par aata hai wo tumhare wahan pahunchne se pehle aa chuka hota hai, aur 1 pass kaafi hai.

Teesra galat mod dheema loop hai: har kadam 1 todna. Ye sahi hai, to har chhota test pass karta hai, aur ise submit karna lubhaata hai. Par 10^9 tak ka `k` matlab har order par 10^9 tak kadam. Jab bhi koi loop lagaatar ek hi kaam kai baar kare, poochho ki kya sab ek saath kar sakte ho: yahan `x = min(cnt[j], need)` 1 kadam me `x` todne karta hai.

**C++: har size ki ginti, upar se neeche thok me todna.**

```cpp
long long cnt[31];
for (int j = 0; j < 31; j++) cnt[j] = (n >> j) & 1;
long long have = __builtin_popcountll(n);
if (k < have || k > n) {
    cout << "NO\n";
    continue;
}
long long need = k - have;
for (int j = 30; j >= 1 && need > 0; j--) {
    long long x = min(cnt[j], need);
    if (x > 0) {
        cnt[j] -= x;
        cnt[j - 1] += 2 * x;
        need -= x;
    }
}
```

Counts `long long` hain kyunki `cnt[0]` 10^9 tak pahunch sakta hai aur `2 * x` 2 · 10^9 ho sakta hai, jo `int` ki seema lagbhag 2.1 · 10^9 se thoda upar hai. Sizes `1LL << j` ki tarah print hote hain; `j ≤ 29` ke saath `int` shift bhi theek hota, par `j ≥ 31` ke liye `1 << j` kitaabi `1 << 40` jaal hai, to 64-bit aadat rakhne layak hai.

**Java: wahi.**

```java
long[] cnt = new long[31];
for (int j = 0; j < 31; j++) cnt[j] = (n >> j) & 1;
long have = Long.bitCount(n);
if (k < have || k > n) {
    out.append("NO\n");
    continue;
}
long need = k - have;
for (int j = 30; j >= 1 && need > 0; j--) {
    long x = Math.min(cnt[j], need);
    if (x > 0) {
        cnt[j] -= x;
        cnt[j - 1] += 2 * x;
        need -= x;
    }
}
```

`Long.bitCount` aur `__builtin_popcountll` number ki 1 bits 1 kadam me ginte hain. Loop `(n >> j) & 1` likh kar jodna wahi number deta hai.

## Code likho

Pehle sanity checks:

- Kya dono seemaayein check hoti hain, `k ≥ popcount(n)` aur `k ≤ n`?
- Kya loop sabse bade size se neeche size 2 tak jaata hai (`j` 30 se 1)?
- Kya har kadam `min(cnt[j], need)` pouches ek saath todta hai?
- Kya counts 64-bit hain, kyunki `2x` 2^31 - 1 paar kar sakta hai?
- Kya print hua size grams me `2^j` hai, exponent `j` nahi?
- Kya `m` 0 se upar count wale sizes ki ginti hai, aur kya sirf wahi print hote hain?

`j = 30` tak kyun? `n ≤ 10^9 < 2^30`, to sabse oonchi set bit zyada se zyada bit 29 hai, aur level 30 hamesha khaali hai. 30 se shuru karna bas safe margin hai. Zaroori ye hai ki loop `n` ki sabse oonchi set bit par ya usse upar shuru ho; neeche shuru karna sabse bada pouch chhod deta aur `need` 0 se upar reh sakta tha.

[[code-tabs]]

Saare 5 programs `n` ke binary roop se counts banate hain, dono seemaayein check karte hain, sabse upar ke size se neeche thok me todte hain, aur har use hua size uski ginti ke saath print karte hain. C, C++ aur Java counts 64-bit integers me rakhte hain. JavaScript numbers 2^53 tak exact hain, to 2 · 10^9 safe hai, aur `n >> j` chalta hai kyunki `n < 2^31`. Output har order par zyada se zyada lagbhag 32 lines hai, kul 32000 lines.

## Jaancho aur seekho

Chalo code ko pehle sample par chalaate hain aur pouches ko level dar level tootte dekhte hain.

[[visual:pouch-split-dry-run]]

`9 4` ke liye 2 thok kadam 2 todne karte hain: 8 `4 + 4` banta hai, phir 4s me se 1 `2 + 2` banta hai. `8 1` ko todne ki zaroorat nahi. `5 6` aur `3 1` 2 seemaayein fail karte hain, alag dishaon me.

**Time complexity:** har order par O(log n), counts banane ke lagbhag 31 kadam, todne ke 30 aur print ke 31. 1000 orders ke liye ye lagbhag 10^5 kadam hain. Har kadam 1 todna ek akele order ke liye 10^9 tak kadam maangta.

**Space complexity:** O(log n), 31 counters.

Dilchasp observations:

- **`n` tak jud kar pahunchne wale sabse kam powers of two `n` ka popcount hain.** 2 barabar pouches jodna hamesha ginti ghataata hai, aur jodne ka ant binary roop hai.
- **`2s` ko `s + s` me todna theek 1 jodta hai.** To pahunchne layak ginti ek akhand range banati hai.
- **Thok kadam `O(k)` ko `O(log n)` banate hain.** 1 size par saare todne ek hi operation hain, to unhe saath karo.
- **Upar se neeche ka kram 1 pass ko har level tak pahunchaata hai.** Maatra neeche bahti hai, to levels bahaav ki disha me dekho.
- **Chhota kiya hua output hal ka hissa hai.** 10^9 tak ke `k` ke saath sizes aur counts hi akela output hai jo fit hota hai.

Humne kaise test kiya:

- Code likhne se pehle humne "theek tab mumkin jab `popcount(n) ≤ k ≤ n`" daawe ko ek chhoti table khoj se check kiya: 300 tak ke har `n` ke liye, powers of two ke jodon se bani pahunchne layak pouch counts ka set theek popcount(`n`) se `n` tak ki range tha. Ye S4 ke stress testing chapter ki stress-testing aadat hai, kisi bhi code se pehle khud idea par lagayi gayi.
- Brute force ne, heap ke saath sabse bada pouch ek baar me 1 tod kar, har chhota test check kiya.
- popcount se neeche `k` wale orders, jaise `3 1`, `7 2` aur `6 1`, chhooti hui neeche ki seema pakadte hain.
- `k = n + 1` wale orders, jaise `5 6` aur `1 2`, chhooti hui upar ki seema pakadte hain.
- `4 4` aur `16 5` jaise orders ko aadhe phir todne padte hain aur ye neeche-se-upar wala loop pakadte hain.
- 10^9 ke paas ke `n` aur `n` se 1000 ke andar ke `k` wale 1000 orders har-kadam-1-todna loop ko ghanton chalaate hain.
- `536870911 29` sabse lamba jawab deta hai, 29 alag sizes, aur `1000000000 1000000000` sabse badi akeli ginti.
- Har output, hamara aur galat wale, usi checker se guzra jo judge use karta hai.

Aam galtiyan:

- **Sirf 1 seema.** `popcount(n) ≤ k` aur `k ≤ n` dono chahiye.
- **Neeche se upar todna.** Aadhe kabhi phir nahi toote.
- **Har kadam 1 todna.** Sahi, par `O(k)`.
- **`int` counts.** `2x` 2 · 10^9 ho sakta hai: stage ki 10 galtiyon ki list wali overflow galti.
- **Bade `j` ke saath 32 bits me `1 << j`**, stage ki list ki `1 << 40` galti. Yahan `j ≤ 29`, par 64-bit shift ka kuch kharcha nahi.
- **`k` numbers print karna.** Output sizes aur counts hona chahiye; `k` numbers gigabytes honge.
- **Size `2^j` ki jagah exponent `j` print karna.**

Ye problem S4 ke bit manipulation basics chapter ka binary roop aur popcount, S4 ke constructive basics chapter ka "pehle exact range dhoondho, phir banao" plan, aur S4 ke greedy basics chapter ka "pehle sabse bada" kram use karti hai.

Is ladder ki related problems: `zero-and-max-sum-count` (ek aur problem jo bit dar bit tay hoti hai, bade `k` ke saath), `same-parity-coach-split` (ek aur "`n` ko theek `k` hisson me baanto" construction, powers of two ki jagah parity ke saath), aur `least-lcm-split`.

Interview follow-ups:

- **Agar pouches 1, 3, 9, 27, ... grams ke ho sakte?** Sabse kam `n` ke base 3 digits ka jod hai, aur ek todna `3s` ko `s + s + s` banata hai, 2 pouches jodte hue. To `k` ki parity bhi sahi honi chahiye: `k - digitsum` even hona chahiye.
- **Agar sabse bhaari pouch jitna ho sake halka hona chahiye?** Hamara loop pehle se ye karta hai. Ye hamesha pehle sabse bada size todta hai, aur size `2^j` par tabhi rukta hai jab un sabko todna `k` se zyada pouches deta. To theek `k` pouches wali koi packing har pouch ko `2^j` se neeche nahi rakh sakti.
- **Agar har pouch zyada se zyada `c` grams ka bhi hona chahiye?** Pehle `c` se bade har pouch ko todo (wo zaroori hai), ginti ko `k` se phir check karo, aur pehle ki tarah aage badho.
- **Agar same `n` aur alag `k` ke saath kai queries ka jawab dena ho?** Range `popcount(n)` se `n` `k` par nirbhar nahi, to `YES` ya `NO` O(1) hai; har jawab banana phir bhi O(log n) hai.
- **Agar pouches us kram me print karne hon jisme machine unhe banati hai, sabse bada pehle?** Sizes sabse bade se neeche print karo; counts wahi rehte hain.

**Revision card:** mumkin ⇔ `popcount(n) ≤ k ≤ n`; binary roop se shuru; size `2^30` se neeche size 2 tak, `x = min(cnt[j], need)` pouches ek saath `cnt[j - 1] += 2x` me todo; size aur count ke jode print karo; 64-bit counts.

**Jab jawab kai ek jaise chhote kadmon se banta hai, unhe group karo: pehle exact range dhoondho, phir poori ginti ko level se level unki bahaav ki disha me le jao.**

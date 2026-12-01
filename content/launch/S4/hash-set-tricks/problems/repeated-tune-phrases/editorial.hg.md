## Samasya

**`n` notes ki ek dhun `s` di hai, har note `S`, `R`, `G`, `M` me se ek, aur ek lambaai `L`. Un alag-alag phrases (lagaataar theek `L` notes ke tukdon) ko gino jo `s` me 2 ya zyada jagah se shuru hoti hain. Copies ek doosre par chadh sakti hain.**

```
Input:
10 3
SRGRGSRGRM

Output:
2
```

Har shuruaat se 3 notes ki phrases hain `SRG`, `RGR`, `GRG`, `RGS`, `GSR`, `SRG`, `RGR`, `GRM`. `SRG` notes 1 aur 6 se shuru hoti hai, `RGR` notes 2 aur 7 se. Baaki har phrase ek baar shuru hoti hai. To 2 alag phrases dohraati hain.

## Samasya samjho

Turant code par mat koodo. Shabd "phrase", "alag" aur "2 ya zyada jagah" har ek apna niyam laata hai, to pehle inhe pakka karte hain.

- **Phrase lagaataar `L` notes ka tukda hai.** Ye kisi note `i` se shuru hoti hai aur note `i + L - 1` par khatam. `n` notes ki dhun me `L ≤ n` hone par `n - L + 1` shuruaat hain, aur `L > n` par ek bhi nahi.
- **Hum alag phrases ginte hain.** Agar `SRG` 5 jagah se shuru hoti hai, to wo jawab me 1 jodti hai, 4 nahi aur 5 bhi nahi.
- **Phrase tab ginti hai jab wo 2 ya zyada jagah se shuru ho.** Ek baar kaafi nahi.
- **Copies chadh sakti hain.** `MMMMM` me `L = 2` ke saath phrase `MM` notes 1, 2, 3 aur 4 se shuru hoti hai. Ye copies notes share karti hain, aur ye theek hai.
- **Sirf 4 letters aa sakte hain.** Ye chhota alphabet ek tohfa hai, aur hum ise use karenge.

> **Note:** Interview me kisi bhi "dohraaya tukda" wale sawaal par poochho "kya 2 copies chadh sakti hain?". Jawab algorithm badal deta hai: overlap allowed ho to har shuruaat ek ummeedvaar hai; na ho to ye bhi yaad rakhna padta hai ki pichhli copy kahan khatam hui.

Hal ka dhaancha, hal jaane se pehle:

```
read n, L and s -> look at every block of L notes -> count the blocks met 2 or more times -> print 1 number
```

### Input ke sawaal

- Dhun kitni lambi hai? **1 se 2 · 10^5 notes tak.**
- Phrase kitni lambi hai? **1 se 20 notes tak.**
- Kya `L` `n` se bada ho sakta hai? **Haan.** Tab koi phrase nahi, aur jawab 0 hai.
- Kaunse letters aa sakte hain? **Sirf `S`, `R`, `G`, `M`,** bina spaces ke.
- Kya ek note lagaataar kai baar aa sakta hai? **Haan,** jaise `SSSSS`. Tab phrase ki copies khoob chadhti hain.

### Output ke sawaal

- Kya print karna hai? **1 integer.**
- Ye kitna bada ho sakta hai? `n - L + 1` shuruaat hain, aur har gini gayi phrase kam se kam 2 use karti hai, to jawab zyada se zyada `(n - L + 1) / 2` hai, **lagbhag 10^5.** Ye `int` me aata hai.
- Kya koi chhupa bada number hai? **Haan, beech ke kaam me.** Agar hum phrase ko number banayein (hum banayenge), to 20 notes ki phrase ko 40 bits chahiye. Ye `int` me nahi aata. Ise yaad rakho.

Hume pata hai kya ginna hai. Ab dhoondhte hain ki tez kaise ginein.

## Hal tak pahuncho

Chalo kuch dhunein haath se dekhte hain.

**Example 1:** Sample 1, `s = SRGRGSRGRM`, `L = 3` → `2`.

**Kyun ye example?** Isme 2 alag phrases hain jo dohraati hain, `SRG` aur `RGR`, aur unki copies ek doosre par chadhti hain: pehli `SRG` (notes 1 se 3) aur pehli `RGR` (notes 2 se 4) 2 notes share karti hain. Isme ek baar aane wali phrases bhi hain, to jo hal har phrase ginta hai wo fail hota hai.

**Example 2:** Sample 2, `s = MMMMM`, `L = 2` → `1`.

**Kyun ye example?** 1 phrase, `MM`, 4 jagah se shuru hoti hai, sab chadhi hui. Jawab 1 hai, 3 nahi ("3 dohraav") aur 4 bhi nahi ("4 copies").

**Example 3:** Sample 3, `s = SRG`, `L = 5` → `0`.

**Kyun ye example?** `L > n`, to koi phrase hai hi nahi. Jo hal `n - L + 1` shuruaat nikalta hai use negative nahi hona chahiye ya ant ke aage nahi padhna chahiye.

**Example 4:** `s = GMSGMSGMS`, `L = 3` → `3`.

**Kyun ye example?** Dhun 3 baar `GMS` hai. Phrases `GMS`, `MSG`, `SGM` har ek dohraati hai (`GMS` 3 baar, baaki 2 baar). 7 shuruaat aur 3 alag phrases hain, to jo hal "har baar jab phrase dobara mile" ginta hai wo `7 - 3 = 4` paata hai.

Chalo note 0 se shuru karte hain (code me index 0 se) aur Example 1 haath se karte hain, jaise koi insaan karega: har phrase likho, aur agar pehle likhi ja chuki ho to tick karo.

- Shuruaat 0: `SRG`. Nayi. Likhi hui: {SRG}.
- Shuruaat 1: `RGR`. Nayi. Likhi hui: {SRG, RGR}.
- Shuruaat 2: `GRG`. Nayi.
- Shuruaat 3: `RGS`. Nayi.
- Shuruaat 4: `GSR`. Nayi.
- Shuruaat 5: `SRG`. **Pehle likhi ja chuki.** `SRG` tick karo. Tick: {SRG}.
- Shuruaat 6: `RGR`. **Pehle likhi ja chuki.** `RGR` tick karo. Tick: {SRG, RGR}.
- Shuruaat 7: `GRM`. Nayi.

2 phrases tick hain, to jawab 2 hai.

Observations:

- **"Kya ye phrase pehle mili?" ek set wala sawaal hai.** Ab tak mili phrases ka ek set `seen` rakho.
- **Dohraai phrase ek hi baar gini jaani chahiye.** To ticks bhi ek set `twice` me jaate hain. Jawab `twice` ka size hai, ticks ki ginti nahi.
- **Padosi phrases `L - 1` notes share karti hain.** Shuruaat 0 ki `SRG` aur shuruaat 1 ki `RGR` `RG` share karti hain. Har phrase ko shuru se banana pichhli ka lagbhag saara kaam dohraana hai.
- **Alphabet me 4 letters hain.** 4 letters har ek 2 bits me aate hain, to 20 notes tak ki phrase 40 bits me aati hai, jo 1 `long long` hai. Ye lesson ka pair key idea (`x * BIG + y`) hai, `L` chhoti values ke tuple tak khincha hua.
- **Lambi dhunon me chhoti phrases ko dohraana hi padta hai.** `L` notes ki sirf `4^L` alag phrases hain: `L = 1` ke liye 4, `L = 8` ke liye 65,536. 2 · 10^5 notes ki dhun me lagbhag 2 · 10^5 shuruaat hain, to `L ≤ 8` ke liye koi phrase dohraane par majboor hai (mumkin phrases se zyada shuruaat). `L = 20` ke liye lagbhag 10^12 mumkin phrases hain, aur random dhun shayad hi koi dohraati hai. To `L` badhne par jawab "lagbhag har phrase" se "lagbhag koi nahi" tak jhoolta hai, aur tests ko dono sire dhakne chahiye.

Kuch tez likhne se pehle, kaam ka ek jaldi hisaab. Lagbhag 2 · 10^5 shuruaat hain, aur har phrase me 20 tak notes. Jo bhi har phrase ke har note ko chhoota hai wo lagbhag `4 · 10^6` steps karta hai; jo har phrase ko har doosri phrase se milaata hai wo lagbhag `4 · 10^10`. Pehla theek hai, doosra nahi. Sawaal ye hai ki kya hum factor `L` bhi hata sakte hain.

**Pehle ek galat raasta.** "Jab bhi phrase pehle se `seen` me ho, jawab me 1 jodo." Example 1 par ye 2 deta hai, jo sahi lagta hai. Example 2 par `MM` shuruaat 1, 2 aur 3 par dobara milti hai: jawab 3 ban jaata hai. **Lekin ye galat jawab hai!** Jawab 1 hai: sirf 1 alag phrase hai. **Seekh: ghatnaayein ginna ("dobara mili") cheezein ginna ("wo phrases jo dobara mili") nahi hai. Jab sawaal "alag" kahe, to jawab ek set ka size hona chahiye.**

**Doosra galat raasta.** Phrase se number banane ke liye koi letter codes jod deta hai: `S = 0, R = 1, G = 2, M = 3`, to `SRG` 3 deta hai. Par `GRS` bhi 3 deta hai, aur `RRR` bhi. **Lekin ye galat jawab hai!** Alag phrases ek key share karti hain, aur ek dohraai phrase ki tarah gini jaati hain. **Seekh: key one-to-one honi chahiye. Jod kram bhool jaata hai. Har letter ko uski apni jagah par, number ke digits ki tarah, rakhna kram bachaata hai.**

### Brute force

Seedha tareeka phrases ko letter-ba-letter milaata hai. Har shuruaat `i` ke liye dekho ki kya wahi phrase kisi pehle ke `j` se shuru hoti hai (tab wo `j` par gini ja chuki). Agar nahi, to dekho ki kya wo kisi baad ke `j` se shuru hoti hai; haan to gino.

```
answer = 0
for i = 0 .. n - L:
    if some j < i has s[j .. j + L - 1] == s[i .. i + L - 1]: skip i
    else if some j > i has s[j .. j + L - 1] == s[i .. i + L - 1]: answer += 1
print answer
```

Ye saaf taur par sahi hai: har dohraai phrase theek apni pehli shuruaat par gini jaati hai.

Ye kitna dheema hai? Jo phrase dohraai nahi jaati, uske liye ye har doosri shuruaat se milaata hai. `n = 2 · 10^5` ke saath ye lagbhag `n² = 4 · 10^10` phrase comparisons hain, har ek `L` letters tak. Iska hamara C++ version random dhunon par 1 second ki limit ke saamne 10 second se zyada chalta hai.

### Better

Har phrase ko string ki tarah kaato aur strings ke 2 sets use karo, `seen` aur `twice`, theek haath wale tareeke ki tarah.

```
for i = 0 .. n - L:
    p = s[i .. i + L - 1]
    if p in seen: add p to twice
    else: add p to seen
print size of twice
```

Ye O(n · L) hai: `n - L + 1` phrases me se har ek ko copy aur hash karne me `L` letters lagte hain. `L ≤ 20` ke saath ye lagbhag `4 · 10^6` letter steps hain, to ye pass hota hai. Par ye 2 · 10^5 tak chhoti strings banata hai, har ek ki apni memory ke saath, aur har phrase ke saare `L` letters hash karta hai jabki pichhli phrase ke baad sirf 2 letters badle (1 andar, 1 bahar). Python me hamara brute-force checker theek yahi hai.

### Optimal

Har phrase ko number banao, aur jab window 1 note aage khiske to number ko O(1) me update karo.

**Kadam 1: har note ke 2 bits.** `S = 0`, `R = 1`, `G = 2`, `M = 3`. Binary me: `00`, `01`, `10`, `11`.

**Kadam 2: phrase base 4 ka number hai.** `L` notes ke codes ek ke baad ek likho, pehla note sabse oonchi jagah par. `SRG` binary me `00 01 10` hai, yaani `0 · 16 + 1 · 4 + 2 = 6`. Ek hi lambaai ki alag phrases alag numbers deti hain, kyunki base-4 number ko `L` digits me likhne ka theek 1 tareeka hai. Isiliye yahan aage wala `S` (aage wala 0) nuksaan nahi karta: har key me theek `L` digits hain, to `SRG` (6) `RG` (6) se confuse nahi hota — `RG` kabhi key nahi, kyunki usme sirf 2 notes hain.

**Kadam 3: slide.** Jab note `i` aata hai:

```
key = ((key << 2) | code(s[i])) & mask,   mask = 2^(2L) - 1
```

- `key << 2` har note ko 1 jagah upar khiskaata hai, neeche jagah banaata hai.
- `| code(s[i])` naye note ko neeche ke 2 bits me likhta hai.
- `& mask` sirf sabse neeche ke `2L` bits rakhta hai: sabse purana note, jo abhi unke upar chala gaya, gir jaata hai.

Jab `i ≥ L - 1` ho jaaye, key me theek notes `i - L + 1 .. i` hain, aur hum use sets se milaate hain.

Chalo Example 1 chalate hain, `L = 3`, `mask = 2^6 - 1 = 63`:

| i | note | key (bits) | key | window poori? | kaam |
|---|---|---|---|---|---|
| 0 | S | 00 | 0 | nahi | |
| 1 | R | 00 01 | 1 | nahi | |
| 2 | G | 00 01 10 | 6 | haan, `SRG` | nayi: seen |
| 3 | R | 01 10 01 | 25 | haan, `RGR` | nayi: seen |
| 4 | G | 10 01 10 | 38 | haan, `GRG` | nayi: seen |
| 5 | S | 01 10 00 | 24 | haan, `RGS` | nayi: seen |
| 6 | R | 10 00 01 | 33 | haan, `GSR` | nayi: seen |
| 7 | G | 00 01 10 | 6 | haan, `SRG` | 6 seen me: twice |
| 8 | R | 01 10 01 | 25 | haan, `RGR` | 25 seen me: twice |
| 9 | M | 10 01 11 | 39 | haan, `GRM` | nayi: seen |

`twice` = {6, 25}, to jawab 2 hai. Row 3 dekho: pehle key `00 01 10` thi; shift karne par `00 01 10 00`, R jodne par `00 01 10 01`, aur mask use aakhri 6 bits, `01 10 01`, tak kaat deta hai. `S` upar se gir gaya.

Wahi slide saade hisaab me, row 6 se row 7: key 33 hai. 2 bits shift karna 4 se guna karna hai: `33 · 4 = 132`. `G` (code 2) jodne par 134. Mask `2^6 = 64` se bhaag ke baad ka shesh rakhta hai: `134 - 2 · 64 = 6`. To `<< 2`, `|` aur `&` bas "4 guna, plus code, modulo 4^L" hain, bits se kiye hue.

Ab Example 2, `s = MMMMM`, `L = 2`, `mask = 15`. `M` `11` hai, to 2 notes ke baad key `11 11 = 15` hai, aur har agle note par 15 hi rehti hai: shift `11` laata hai aur mask purana `11` gira deta hai. Shuruaat 0 15 ko `seen` me daalti hai. Shuruaat 1 15 ko `seen` me paati hai aur `twice` me daalti hai. Shuruaat 2 aur 3 phir 15 paati hain aur `twice` me phir daalti hain, jo kuch nahi badalta, kyunki set har key ek baar rakhta hai. Jawab 1 hai, aur overlaps ko koi khaas dhyaan nahi chahiye tha: har shuruaat apni window hai, padosiyon ke saath chahe jo share kare.

Aur Example 4, `s = GMSGMSGMS`, `L = 3`. Keys hain `GMS = 2 · 16 + 3 · 4 + 0 = 44`, `MSG = 3 · 16 + 0 + 2 = 50`, `SGM = 0 + 2 · 4 + 3 = 11`, phir wahi 3 keys dobara, aur ek baar aur `GMS = 44`. Pehli 3 shuruaat `seen` ko 44, 50 aur 11 se bharti hain. Agli 3 shuruaat 44, 50 aur 11 ko `twice` me daalti hain. Aakhri shuruaat 44 se teesri baar milti hai, aur `twice` nahi badhta. Jawab 3 hai, jabki "har dohraav gino" 4 kehta.

**2 sets kyun, count map kyun nahi?** Key se count ka map bhi chalta hai: har key gino, phir un keys ko gino jinka count kam se kam 2 hai. Ye 2 passes hain, ya 1 pass aur map par ek loop. 2 sets ye 1 pass me karte hain aur koi count nahi rakhte. 1 set ke saath ek aur tareeka: jawab me 1 tabhi jodo jab key **doosri** baar mile, jiske liye "doosri" jaanna padta hai, to phir counts chahiye. Inme se koi bhi theek hai; zaroori ye hai ki har phrase zyada se zyada 1 jode.

**Ye sahi kyun hai?** Har `i ≥ L - 1` ke liye key theek notes `i - L + 1 .. i` ka base-4 number hai: induction se, har kadam 1 digit jodta hai aur mask aakhri `L` digits rakhta hai. Barabar phrases barabar keys deti hain, aur lambaai `L` ki alag phrases alag keys, kyunki `L` digits wala base-4 likhna one-to-one hai. To "key pehle mili" ka matlab "phrase pehle mili", aur 2 sets theek un alag phrases ko ginte hain jo 2 ya zyada baar mili.

**Ek tasveer jo madad karti hai.** Key ko 2-bit tiles ki conveyor belt par ek khidki samjho. Har kadam par belt 1 tile chalti hai: daayen se nayi tile aati hai, aur sabse baayen wali tile kinaare se gir jaati hai (yahi mask hai). Khidki hamesha theek `L` tiles dikhati hai, aur unhe 1 number ki tarah padhna key deta hai. Har kadam ka kaam `L` par bilkul nirbhar nahi.

> **Note:** Mask `2^(2L) - 1` hai, aur `L = 20` ke liye isme 40 bits hain. Ise C++ me `(1ULL << (2 * L)) - 1` aur Java me `(1L << (2 * L)) - 1` ki tarah banao. `int` ke saath `1 << 40` 2^40 nahi deta: Java `40 % 32 = 8` se shift karta hai, aur C++ ise undefined behaviour kehta hai.

**C++.**

```cpp
unsigned long long mask = (1ULL << (2 * L)) - 1, key = 0;
unordered_set<unsigned long long> seen, twice;
for (int i = 0; i < n; i++) {
    key = ((key << 2) | code(s[i])) & mask;
    if (i >= L - 1) {
        if (seen.count(key)) twice.insert(key);
        else seen.insert(key);
    }
}
cout << twice.size() << '\n';
```

`code` ek chhota lambda hai jo `S, R, G, M` ko `0, 1, 2, 3` me badalta hai. Key `unsigned` hai, to left shift hamesha theek se defined hai.

**Java.**

```java
long mask = (1L << (2 * L)) - 1, key = 0;
HashSet<Long> seen = new HashSet<>(), twice = new HashSet<>();
for (int i = 0; i < n; i++) {
    key = ((key << 2) | code(s.charAt(i))) & mask;
    if (i >= L - 1) {
        if (seen.contains(key)) twice.add(key);
        else seen.add(key);
    }
}
System.out.println(twice.size());
```

`1L` me `1` ke baad wala `L` shift ko 64 bits me karwaata hai. Iske bina shift 32 bits me hota hai aur har `L ≥ 16` ke liye mask galat hai.

**Strings ko hi hash kyun na karein?** Is problem ke liye "Better" tareeka pass hota hai. Packed key phir bhi 3 baaton me jeetti hai: har note par O(L) ki jagah O(1) lagta hai, har phrase ke liye poore string object ki jagah 8 bytes rakhti hai, aur phrase ko saada number bana deti hai jise sort, compare ya array index ki tarah use kiya ja sake. C me, jahan built-in hash set nahi, packed keys ko seedhe sort kiya ja sakta hai, aur barabar padosi dohraav dikhate hain; hamara C solution theek yahi karta hai.

**Ye kitna door tak chalta hai?** Har letter ke 2 bits ke saath 64-bit key 32 letters tak rakhti hai. Lambi phrases ke liye, ya saare 26 letters jaise bade alphabet ke liye, exact key nahi samaati, aur standard auzaar **rolling hash** hai: wahi slide, par number ek bade prime ke modulo liya jaata hai, to 2 alag phrases (kabhi-kabhaar) ek key share kar sakti hain. Yahan alphabet aur `L ≤ 20` itne chhote hain ki key exact hai, takraav ka koi mauka nahi.

**Complexity ke dabbe.** Brute force O(n² · L) hai. Saari phrases ko strings ki tarah sort karna O(n L log n) hota, behtar par sabse achha nahi. String set O(n · L) hai. O(n) ke liye har note par O(1) kaam chahiye, aur sliding key theek wahi deti hai. O(n) se neeche nahi ja sakte, kyunki har note padhna padta hai.

## Code likho

Code se pehle sanity checks:

- Kya mask `2^(2L) - 1` 64 bits me bana hai?
- Kya key **har** note par update hoti hai, par check sirf tab jab `i ≥ L - 1`?
- Kya kram "shift, naya note jodo, mask" hai?
- Kya jawab `twice` ka size hai, aur kya har phrase `twice` me zyada se zyada ek baar jaati hai?
- Jab `L > n`, kya loop bas kabhi key check nahi karta, to 0 print hota hai?
- Kya dhun 1 string ki tarah padhi gayi hai, dheeme input se letter-ba-letter nahi?

**Brute force ke saath test karo.** Ek chhota stress test yahan lagbhag har chook pakad leta hai. Sirf 2 letters par 1 se 30 notes ki random dhunein banao (taaki dohraav aam hon), `L` 1 se 6 tak chuno, aur string-set wale hal se milao. Bhoola hua mask turant fail hota hai, kyunki tab key window se pehle ke notes yaad rakhti hai. `int` mask bug ke liye 16 se 20 tak `L` wala test chahiye, kyunki chhota `L` use chhupa deta hai.

[[code-tabs]]

C++, Java aur Python versions ek hi loop hain. C version saari keys rakhta hai, unhe sort karta hai, aur 2 ya zyada barabar keys ke groups ginta hai, kyunki C me built-in hash set nahi hai. JavaScript alag hai: uske bit operators `<<`, `|` aur `&` 32-bit integers par chalte hain, to 40-bit key kat jaayegi. Hamara JavaScript version iski jagah hisaab se slide karta hai, `key = (key * 4 + code) % 4^L`, jo exact rehta hai kyunki har value 2^53 se neeche hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain. Har frame ek poori window dikhata hai: uski key, aur ki key nayi hai ya pehle se `seen` me.

[[visual:repeated-tune-phrases-dry-run]]

Keys 6, 25, 38, 24, 33 aati hain, phir 6 aur 25 dobara, phir 39. 6 (`SRG`) aur 25 (`RGR`) ke dohraav `twice` me jaate hain, aur program 2 print karta hai.

**Time complexity:** average O(n): har note par 1 shift, 1 OR, 1 mask aur hash set me zyada se zyada 1 lookup aur 1 insert. `n = 2 · 10^5` ke liye ye kuch laakh saste steps hain, brute force ke lagbhag `4 · 10^10` comparisons ke saamne.

**Space complexity:** 64-bit keys ke 2 sets ke liye O(n), zyada se zyada `n - L + 1` keys.

Dilchasp observations:

- **Chhota alphabet string ko number bana deta hai.** Har letter ke 2 bits, `L` letters, ek 64-bit key.
- **Jab key number ki tarah bani ho to window khiskaana O(1) hai.** Naya digit andar shift karo, purana mask se bahar.
- **Fixed lambaai aage ke zero ko surakshit banaati hai.** `SSR` aur `SR` dono 1 hote, par sirf theek `L` notes ki keys hi kabhi milaayi jaati hain.
- **"Alag" ka matlab set.** `twice` ka size, dohraavon ki ginti nahi.
- **Bits ko sahi type chahiye.** 40 bits ko 64-bit integer chahiye, aur shift kiya gaya constant bhi 64-bit hona chahiye.

Humne ise kaise test kiya:

- String-set checker har test par chala.
- `MMMMM` aur 1 letter ki doosri lambi kataarein chadhi copies check karti hain aur har dohraav ginna pakadti hain.
- `L > n` aur `L = n` wali dhunein "koi phrase nahi" aur "1 phrase" cases check karti hain.
- Aisi dhunein jahan phrase alag pehle ke notes ke baad dohraati hai, bina mask wali key pakadti hain.
- 16 se 20 tak `L` wale tests, jinme aisi phrases bhi hain jo sirf apne pehle notes me alag hain, `int` key ya mask pakadte hain.
- Ek random aadhi dhun do baar gaayi hui sabse bade jawab deti hai, 10^5 ke kareeb.
- 2 · 10^5 notes ki random dhunein shuruaaton ke har pair ki O(n²) tulna pakadti hain.

Aam galtiyan:

- Alag phrases ginne ki jagah har dohraav par 1 jodna.
- Mask bhool jaana, to key window se pehle ke notes saath le jaati hai.
- Mask ko `int` shift se banana.
- Window poori hone se pehle (`i < L - 1`) key check karna.
- Phrase ko letter codes ke jod me badalna, jo kram bhool jaata hai.

Is chapter ke jude problems: `distinct-value-pairs-target` (ek pair jise 1 number se naam diya ja sakta hai), `close-readings-nearby` (ek set jo window ke saath khiskta hai) aur `digit-square-loop` (dekhi values ka set jo dohraav dhoondhta hai).

Interview ke follow-ups:

- **Agar dohraai phrases print karni hon?** `twice` ki har key ko decode karo: upar se ek baar me 2 bits padho, ya har key ki pehli shuruaat rakho aur phrase `s` se kaato.
- **Agar copies chadh na sakein?** Har key ke liye uski pichhli gini copy ka ant rakho, aur nayi copy tabhi gino jab wo us ant ke baad shuru ho.
- **Agar alphabet 26 letters ka ho?** Har letter ke 5 bits lo, to 12 letters 60 bits me aate hain; lambi phrases ke liye bade prime ke modulo rolling hash par jao, aur jab zaroori ho to letters milaakar match pakka karo.
- **Agar sabse lambi dohraai phrase chahiye?** `L` par binary search: agar lambaai `L` ki phrase dohraati hai, to har chhoti lambaai ki bhi ek dohraati hai. Har test rolling hash ke saath yahi O(n) hal hai.
- **Agar dhun ek stream ki tarah aaye, rakhne ke liye bahut lambi?** Sliding key ko sirf aakhri `L` notes chahiye, jo uske paas pehle se hain; sirf sets badhte hain.

**Revision card:** har note ke 2 bits; `key = ((key << 2) | code) & mask`, `mask = 2^(2L) - 1` 64 bits me; check sirf jab `i ≥ L - 1`; `seen` aur `twice` sets; `twice` ka size print karo. O(n). Jaal: dohraav ginna, mask nahi, `int` mask, jod wali keys.

**Jab window chhote alphabet par khiske, to uski key number ki tarah banao: naya letter andar shift karo, purana mask se bahar karo, aur yaad rakhne ka kaam set ko do.**

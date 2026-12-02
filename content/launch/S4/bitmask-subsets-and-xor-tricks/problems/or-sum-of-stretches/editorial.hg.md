## Samasya

**`n` board patterns `a[0..n-1]` diye hain, har ek `2^30` se neeche. Saare stretches `0 ≤ l ≤ r ≤ n − 1` par `a[l] | a[l + 1] | ... | a[r]` ka jod print karo.**

```
Input:
5
5 0 8 2 16

Output:
193
```

15 stretches hain. Jaise, boards 1 se 3 ki chamak `0 | 8 | 2 = 10` hai, akele board 1 ki chamak 0 hai, aur saare 5 boards ki chamak `5 | 0 | 8 | 2 | 16 = 31` hai. 15 chamak milkar 193 hoti hain.

## Samasya samjho

Task 1 number maangta hai, par usme bahut kaam chhupa hai: `n(n + 1) / 2` stretches hain, aur har ek ka apna OR hai. Pehle pakka kar lete hain ki joda kya ja raha hai.

- **Pattern** `2^30` se neeche ka number hai. Board ka lamp `b` on hai jab uske pattern ka bit `b` 1 ho. Bits 0 se gine jaate hain, sabse neecha bit pehle.
- **Stretch** ek dusre ke bagal wale boards ka run hai, `l` se `r` tak, kam se kam 1 board ke saath.
- Stretch ki **chamak** uske patterns ka OR hai. Chamak ka bit `b` 1 hai jab stretch ke **kam se kam 1** board me bit `b` ho.
- **Jawab** har stretch ki chamak jodta hai, har ek ek baar.

Ye rahe Sample 1 ke 5 boards binary me, sabse ooncha bit left me:

| board | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| pattern | 5 | 0 | 8 | 2 | 16 |
| binary | 00101 | 00000 | 01000 | 00010 | 10000 |

Board 1 se board 3 tak ka stretch lo: patterns `0, 8, 2`. Lamp 3 board 2 me on hai aur lamp 1 board 3 me, to chamak me bits 3 aur 1 hain: `8 + 2 = 10`. Akela board 1 andhera hai, to uski chamak 0 hai.

> **Note:** OR bits ko sirf on karta hai, kabhi off nahi. Stretch me board jodne se chamak same reh sakti hai ya badi ho sakti hai, kabhi chhoti nahi. Ye XOR ka ulta hai, jo neeche ja sakta hai, aur yahi property "bit kitni baar on hai" ginna aasaan banati hai.

Hal ka dhaancha, hal jaane se pehle:

```
read n and the patterns -> for each bit, count something about runs -> combine into 1 number -> print it
```

### Input ke sawaal

- Kitne boards? **1 se 1.3 · 10^5 tak.**
- Pattern kitna bada? **0 se 2^30 − 1 tak.** Ye `int` me aata hai.
- Kya pattern 0 ho sakta hai? **Haan.** Andhera board koi lamp nahi jodta, par stretches ko lamba phir bhi banata hai.
- Kya patterns dohra sakte hain? **Haan.**

### Output ke sawaal

- Kya print hota hai? **1 number.**
- Kya ye 0 ho sakta hai? **Haan,** jab har board andhera ho.
- Ye kitna bada ho sakta hai? Har chamak zyada se zyada `2^30 − 1` hai, aur zyada se zyada `n(n + 1) / 2` stretches hain. `n = 1.3 · 10^5` ke liye ye `8450065000` stretches hain, to jawab zyada se zyada `8450065000 · 1073741823` hai, lagbhag `9.07 · 10^18`. Sabse bada signed 64-bit number `9223372036854775807` hai, lagbhag `9.22 · 10^18`. **Ye aata hai, par bas kinaare par.** Isiliye `n` ki limit `1.3 · 10^5` hai: `1.5 · 10^5` boards ke saath worst case `2^63 − 1` paar kar jaata. Jawab ke liye, aur usme jaane wali har ginti ke liye, C++ me `long long` aur Java me `long` use karo.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch haath se karte hain.

**Example 1:** Sample 1, patterns `5 0 8 2 16` → `193`.

**Kyun ye example?** 0 se 4 tak har lamp kisi board me on hai, par har ek sirf 1 board me, alag jagah: shuru me (lamps 0 aur 2), beech me (lamps 3 aur 1) aur ant me (lamp 4). Aur board 1 andhera hai. To har lamp ke aas-paas andhere runs ka alag set hai.

**Example 2:** 1 board, `7` → `7`.

**Kyun ye example?** Theek 1 stretch hai, akela board. Jawab khud pattern hai.

**Example 3:** `1073741823 0 1073741823` → `5368709115`.

**Kyun ye example?** `1073741823 = 2^30 − 1` me saare 30 lamps on hain. 6 stretches me se sirf akela board 1 andhera hai; baaki 5 `1073741823` chamakte hain. Total `5 · 1073741823 = 5368709115` `2^31 − 1` se zyada hai, to 32-bit jawab fail hota hai, aur bit 29 gina jaana chahiye.

**Example 4:** `4 0 0 0 0 0` → `24`.

**Kyun ye example?** Sirf board 0 roshan hai, lamp 2 ke saath (keemat 4). Stretch 4 tab chamakta hai jab usme board 0 ho, yaani jab wo board 0 se shuru ho: 6 stretches, to `6 · 4 = 24`. Ant ke 5 andhere boards 1 lamba run banate hain jo aakhri board ko chhoota hai, aur wahin ek aam bug chhupa hai.

**Example 5:** `3 3 3 3` → `30`.

**Kyun ye example?** Har board me lamps 0 aur 1 hain aur kuch nahi, to har stretch theek 3 chamakta hai. `4 · 5 / 2 = 10` stretches hain, to jawab 30 hai. Run wale nazariye me lamps 0 aur 1 ka koi andhera board hi nahi: har andhera run lambaai 0 ka hai, `zero = 0`, aur dono lamps saare 10 stretches me chamakte hain. Lamps 2 se 29 har board par andhere hain: lambaai 4 ka 1 run, `zero = 10`, aur wo kahin nahi chamakte. Formula ke 2 chhor 1 chhote test me.

Chalo pehle Example 1 dheeme tareeke se karte hain, taaki ek bharose layak number ho. Har start ke liye running OR ke saath right me badho aur jodo:

- Start 0: `5`, `5 | 0 = 5`, `5 | 8 = 13`, `13 | 2 = 15`, `15 | 16 = 31`. Jod `69`.
- Start 1: `0`, `8`, `10`, `26`. Jod `44`.
- Start 2: `8`, `10`, `26`. Jod `44`.
- Start 3: `2`, `18`. Jod `20`.
- Start 4: `16`. Jod `16`.

`69 + 44 + 44 + 20 + 16 = 193`.

Ab wahi jawab bit by bit. Har chamak usme on lamps par `2^b` ka jod hai. To jawab, har lamp `b` ke liye, `2^b` guna un stretches ki ginti hai jinme lamp `b` chamakta hai. Chalo ye lamp 3 (keemat 8) ke liye ginte hain, jo sirf board 2 par on hai.

"Chamakna" seedha ginna mushkil hai: stretch chamakta hai agar usme lamp 3 wala **koi bhi** board ho. Ulta ginna aasaan hai: stretch lamp 3 ke liye andhera hai jab usme **har** board me lamp 3 off ho. Aisa stretch poori tarah lamp 3 ke bina boards ke ek run ke andar hona chahiye. Lamp 3 ke liye uske bina boards `0, 1` aur `3, 4` hain: lambaai 2 ke 2 runs. Lambaai 2 ka run `2 · 3 / 2 = 3` stretches rakhta hai. To `3 + 3 = 6` stretches lamp 3 ke liye andhere hain, aur `15 − 6 = 9` chamakte hain. Ye `9 · 8 = 72` jodte hain.

Baaki lamps isi tarah:

- Lamp 0 (keemat 1), sirf board 0 par on: andhera run boards 1 se 4 hai, lambaai 4, jo `4 · 5 / 2 = 10` stretches rakhta hai. `15 − 10 = 5` chamakte hain. `5` jodta hai.
- Lamp 1 (keemat 2), sirf board 3 par on: lambaai 3 (boards 0 se 2) aur 1 (board 4) ke andhere runs: `6 + 1 = 7`. `15 − 7 = 8` chamakte hain. `16` jodta hai.
- Lamp 2 (keemat 4), sirf board 0 par on: lamp 0 jaisa, `5` stretches. `20` jodta hai.
- Lamp 4 (keemat 16), sirf board 4 par on: lambaai 4 ka andhera run (boards 0 se 3): `10`. `5` chamakte hain. `80` jodta hai.

`5 + 16 + 20 + 72 + 80 = 193`. Wahi total, aur koi stretch nahi banaya gaya.

Observations:

- **ORs ka jod bits par jod me toot jaata hai.** OR me, XOR ki tarah, carry nahi hota. Har bit akele gina ja sakta hai aur phir `2^b` se toula ja sakta hai.
- **"Kam se kam 1" ginna mushkil hai; "ek bhi nahi" aasaan.** Jis stretch ke kisi board me bit `b` nahi, wo bit `b` ke bina boards ke run ke andar hai.
- **Lambaai `L` ka run `L(L + 1) / 2` stretches rakhta hai.** Isme lambaai 1 ke `L` stretches hain, lambaai 2 ke `L − 1`, aur aise hi, lambaai `L` ke 1 tak: `L + (L − 1) + ... + 1`.
- **Alag runs kabhi koi stretch share nahi karte.** Unke beech bit `b` wala board baitha hai, aur use paar karne wale har stretch me wo board hai. To runs ki andheri ginti bas jud jaati hai.
- **Stretches ki kul ginti `n(n + 1) / 2` hai.** Chamakne wale stretches wo minus andhere wale hain.

**Pehle ek galat mod.** Koi `xor-pair-sum-total` ki XOR trick copy karne ki koshish karta hai: "bit `b` ke liye bit wale `ones` boards lo aur kisi cheez se guna karo". Jaise, "bit `b` wala har board use rakhne wale har stretch ko roshan karta hai, aur position `i` ka board `(i + 1) · (n − i)` stretches me hai", to wo har roshan board ke liye `(i + 1) · (n − i) · 2^b` jodte hain. Example 3, `1073741823 0 1073741823`, par board 0 3 stretches me hai aur board 2 3 me, to har bit ko `6` stretches milte hain aur jawab `6 · 1073741823` aata hai. **Par ye galat jawab deta hai!** Stretch `0..2` me dono roshan boards hain aur wo do baar gina jaata hai, jabki chamakta sirf ek baar hai. Sahi ginti 5 hai. OR "kam se kam 1" hai, aur har roshan board par jodna stretch ko usme maujood har roshan board ke liye ek baar ginta hai. **Seekh: jab shart "kam se kam 1" ho, to complement, "ek bhi nahi", gino aur ghatao.**

**Ek doosra galat mod.** Run idea ke saath koi loop likhta hai "jab board me bit `b` ho, current run band karo aur `run · (run + 1) / 2` jodo". Example 4 me lamp 2 ke liye board 0 me bit hai aur wo ek khaali run band karta hai, aur phir 5 andhere boards 5 ka run banate hain jo kabhi band nahi hota, kyunki uske baad bit wala koi board nahi aata. Andheri ginti 0 rehti hai, to saare 21 stretches chamakte lagte hain: `21 · 4 = 84`. **Par ye galat jawab deta hai!** Jawab 24 hai; andhere tail ke andar ke 15 stretches kho jaate hain. **Seekh: run array ke ant par bhi khatam ho sakta hai, sirf separator par nahi. Loop ke baad aakhri run band karo.**

### Brute force

Seedha tareeka theek haath wala run hai.

```
total = 0
for l = 0 .. n - 1:
    cur = 0
    for r = l .. n - 1:
        cur |= a[r]
        total += cur
print total
```

Ye saaf taur par sahi hai: har stretch ek baar dekha jaata hai, aur uska OR ek baar me 1 board jodkar banta hai. 64-bit `total` ke saath ye kabhi overflow nahi hota.

Ye kitna dheema hai? Ye saare `n(n + 1) / 2` stretches dekhta hai: `n = 1.3 · 10^5` par `8.45 · 10^9`. Har step 1 OR aur 1 jod hai, par agle step ko pichhle 1 ka result chahiye, to CPU unhe theek se overlap nahi kar pata. Hamari machine par C++ version ko lagbhag 4 second chahiye jabki limit 1 second hai. Ye chhote tests check karta hai.

Barbaadi kahan hai? Brute force "is stretch ka OR kya hai?" `8 · 10^9` baar poochhta hai. Jawab ko sirf, 30 bits me se har ek ke liye, 1 ginti chahiye: kitne stretches me bit on hai. Aur har ginti 1 bit ke runs se aati hai, jinhe dhoondhne me 1 pass lagta hai.

### Optimal

Maan lo `total = n(n + 1) / 2`. Har bit `b` ke liye 0 se 29 tak:

1. `run = 0` aur `zero = 0` ke saath boards par chalo.
2. Agar board `i` me bit `b` hai, to andhere boards ka current run khatam: `zero += run · (run + 1) / 2`, phir `run = 0`.
3. Warna `run += 1`.
4. Aakhri board ke baad aakhri run band karo: `zero += run · (run + 1) / 2`.
5. Bit `lit = total − zero` stretches me chamakta hai. Jawab me `lit · 2^b` jodo.

```
answer = sum over b of (n(n + 1) / 2 − sum over dark runs of L(L + 1) / 2) · 2^b
```

Chalo Example 1 ka lamp 1 loop se chalaate hain. Boards `5, 0, 8, 2, 16`; sirf board 3 (pattern 2) me bit 1 hai.

- Board 0: bit 1 nahi, `run = 1`.
- Board 1: nahi, `run = 2`.
- Board 2: nahi, `run = 3`.
- Board 3: haan. `zero += 3 · 4 / 2 = 6`, `run = 0`.
- Board 4: nahi, `run = 1`.
- Ant: `zero += 1 · 2 / 2 = 1`, to `zero = 7`.

`lit = 15 − 7 = 8`, aur lamp 1 `8 · 2 = 16` jodta hai. Ye haath wali ginti se milta hai.

**Ek chhota speed-up jo hum use karte hain.** Sabse bade pattern se upar ke bits har board par off hain. Aise bit ke liye poori row lambaai `n` ka 1 andhera run hai, to `zero = total` aur `lit = 0`. Reference sabse bade pattern ke sabse oonche bit par ruk jaata hai, is chapter ki doosri per-bit problems ki tarah. Jawab nahi badalta, aur dry run sirf wo 5 bits dikhata hai jo Sample 1 use karta hai.

**Yahan types kyun maayne rakhte hain.** `run` `n = 1.3 · 10^5` jitna lamba ho sakta hai. Tab `run · (run + 1)` lagbhag `1.7 · 10^10` hai, `2^31 − 1` se bahut upar. Jis test me patterns `2^16` se neeche hain, wahan bits 16 se 29 har board par off hain, to un har bit ka lambaai `n` ka 1 run hai. Jo hal `run` ko `int` me rakhta hai aur `int` me guna karta hai, use aise har bit par kachra milta hai. To `run`, `zero`, `lit` aur jawab sab 64-bit hain.

> **Note:** Test "2^30 − 1, 0, 2^30 − 1, 0, ..." ka `1.3 · 10^5` boards ke saath jawab `9073118404350000000` hai, `2^63 − 1` se sirf lagbhag `1.5 · 10^17` neeche. Yahan had ka dhyaan se check vehem nahi hai: isi ne `n` ki limit tay ki.

**C++.**

```cpp
long long total = (long long)n * (n + 1) / 2;
long long ans = 0;
for (int b = 0; (mx >> b) > 0; b++) {
    long long zero = 0, run = 0;
    for (long long x : a) {
        if ((x >> b) & 1) { zero += run * (run + 1) / 2; run = 0; }
        else run++;
    }
    zero += run * (run + 1) / 2;
    ans += (total - zero) * (1LL << b);
}
```

`(long long)n * (n + 1)` guna se pehle cast karta hai; `int` me `n * (n + 1)` `n = 1.3 · 10^5` ke liye turant overflow ho jaata.

**Java.**

```java
long total = (long) n * (n + 1) / 2;
long ans = 0;
for (int b = 0; (mx >> b) > 0; b++) {
    long zero = 0, run = 0;
    for (long x : a) {
        if (((x >> b) & 1) == 1) { zero += run * (run + 1) / 2; run = 0; }
        else run++;
    }
    zero += run * (run + 1) / 2;
    ans += (total - zero) * (1L << b);
}
```

Java me `(x >> b) & 1` ek `long` hai, to use `1` se seedhe compare kiya jaata hai: Java numbers ko true ya false nahi maanta.

**Ye sahi kyun hai?** Fixed bit `b` ke liye har stretch ya to andhera hai (kisi board me bit `b` nahi) ya roshan. Andhere stretch me bit `b` wala koi board nahi, to wo bit `b` ke bina boards ke theek 1 maximal run ke andar hai, aur aise run ke andar ka har stretch andhera hai. Loop har maximal run ko ek baar dhoondhta hai, aakhri 1 samet, aur uske andar ke stretches ki ginti jodta hai. To `zero` theek andhere stretches ki ginti hai, aur `total − zero` un stretches ki ginti jinke OR me bit `b` hai. Unme se har ek apni chamak me `2^b` jodta hai, aur chamak theek un bits ka jod hai, to saare bits par `lit · 2^b` jodna saari chamak ka jod deta hai.

**Roshan stretches ginne ka ek aur tareeka.** Andhere runs ki jagah **pehle** roshan board se gino: jis stretch ka bit `b` wala pehla board position `i` par hai, wo pichhle roshan board `p` ke baad shuru hota hai (yaani `p + 1..i` me) aur `i` se aage kahin bhi khatam hota hai (yaani `i..n − 1` me). Ye `(i − p) · (n − i)` stretches hain, aur har roshan stretch ka theek 1 pehla roshan board hai. Ye same numbers deta hai: Example 1 me lamp 3 ke liye akela roshan board `i = 2` hai `p = −1` ke saath, to `3 · 3 = 9`. Dono tareeke har bit par `O(n)` hain; runs wala version wo hai jo ye chapter use karta hai.

**Complexity boxes.** Brute force `O(n^2)` hai. Per-bit runs `O(30 · n)` hain: limits par lagbhag `3.9 · 10^6` steps. Har board padhna padta hai, to `O(n)` farsh hai, aur 30 bits ki fixed ginti hai.

## Code likho

Pehle sanity checks:

- Kya `total` 64 bits me bana hai, guna se pehle cast ke saath?
- Kya run dono jagah band hota hai, jab roshan board use khatam kare aur aakhri board ke baad?
- Kya band hone ke baad `run` 0 par reset hota hai?
- Kya `run`, `zero` aur jawab 64-bit hain?
- Kya bit loop bit 29 (ya sabse bade pattern ke sabse oonche bit) tak pahunchta hai?
- Kya bit `(x >> b) & 1` se test hota hai, `x & b` se nahi?

**JavaScript ke baare me.** Jawab lagbhag `9 · 10^18` tak ja sakta hai, par JavaScript numbers sirf `2^53 ≈ 9 · 10^15` tak exact hain. Stretches ki ginti `10^10` se neeche hai, to wo saade numbers ki tarah theek hai. JavaScript reference har `lit` ko `BigInt` banata hai aur `lit · 2^b` ko `BigInt` ki tarah jodta hai.

**Overflow kaisa dikhta hai.** `2^16` se neeche ke patterns wale 1.3 · 10^5 boards lo. Bit 20 ke liye har board andhera hai, to `run` 130000 tak pahunchta hai. `int` me `run · (run + 1)` `16900130000` hai, jo wrap hokar `16900130000 − 3 · 4294967296 = 4015228112` banta hai, aur signed `int` ki tarah wo `−279739184` hai. Aadha karke ye `8450065000` ki jagah lagbhag `−1.4 · 10^8` hai, to bit lagbhag `8.6 · 10^9` stretches me chamakta lagta hai jabki wo kisi me nahi chamakta. Aise 14 bits, har ek bahut bade farak se galat, aur koi error message nahi.

**Brute force ke khilaaf test karo.** 300 boards tak ke random tests formula check karte hain. Sabse kaam ke chhote patterns sparse wale hain: zyadatar andhere boards aur kuch roshan, taaki runs lambe hon aur tail run aksar andhera ho. Random 30-bit patterns bit 29 check karte hain. 16-bit patterns wale bade tests `int` run product check karte hain, aur baari baari full aur andhere boards sabse bada jawab banate hain.

[[code-tabs]]

C++ aur Java code step by step milte hain: boards aur sabse bada pattern padho, phir har bit ke liye boards par chalo, har andhera run band karo (aakhri 1 bhi), aur 64-bit jawab me `(total − zero) · 2^b` jodo. C version `long long` ke saath yahi karta hai. JavaScript version har hissa `BigInt` ki tarah jodta hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Hum ek baar me 1 lamp dekhte hain: uske liye kitne stretches andhere hain, kitne chamakte hain, aur wo kya jodta hai.

[[visual:board-glow-dry-run]]

5 lamps 15 me se 5, 8, 5, 9 aur 5 stretches me chamakte hain, aur 5, 16, 20, 72 aur 80 jodte hain, total 193.

**Time complexity:** `O(30 · n)`: har bit ke liye boards par 1 pass. `n = 1.3 · 10^5` ke liye ye lagbhag `3.9 · 10^6` steps hain, jabki brute force ke lagbhag `8.45 · 10^9`.

**Space complexity:** patterns ke liye `O(n)`; counters `O(1)` hain.

Dilchasp observations:

- **Complement counting.** "Kam se kam 1 roshan board" "koi roshan board nahi" ka complement hai, aur doosra runs ka saaf product hai. Kai counting problems is tarah aasaan ho jaati hain.
- **Wahi per-bit idea, alag ginti.** Pair XOR sum ke liye ginti `ones · zeros` thi. Stretch ORs ke liye ye `total − sum of L(L + 1) / 2` hai. Stretch ANDs ke liye ye bit **wale** boards ke runs hote.
- **OR sirf badhta hai.** Fixed start par running OR zyada se zyada 30 baar badalta hai. Yahi mushkil problems `distinct-or-of-stretches` aur `shortest-stretch-or-at-least-k` ki chaabi hai.
- **Had ne limit tay ki.** `n(n + 1) / 2 · (2^30 − 1)` `n = 1.3 · 10^5` ke liye signed 64 bits me aata hai aur `1.5 · 10^5` ke liye nahi.
- **Runs 2 tarah khatam hote hain.** Separator par aur array ke ant par. Doosra bhoolna classic hai.

Humne kaise test kiya:

- Brute force ne 300 boards tak ke har chhote test ko check kiya.
- Aakhri board tak pahunchne wala andhera run (Example 4, Sample 1 me lamps 0 aur 2) bhoola hua aakhri run pakadta hai.
- 1.3 · 10^5 boards par 16-bit patterns bits 16 se 29 ke liye lambaai `n` ke runs banate hain aur `int` run product pakadte hain.
- Andhere boards ke bagal me full patterns bit 29 use karte hain aur sabse bada jawab dete hain, lagbhag `9.07 · 10^18`.
- Saare andhere boards 0 dete hain, aur barabar boards `total` guna pattern.
- 1.3 · 10^5 boards har start se running OR ka time khatam kar dete hain.

Aam galtiyan:

- Aakhri run band na karna.
- Har roshan board par ginna, jo stretch ko usme maujood har roshan board ke liye ek baar ginta hai.
- `run · (run + 1) / 2` ya `n · (n + 1) / 2` 32 bits me.
- Bit 29 bhoolna, ya bits ko `x & b` se test karna.
- Jawab ko `2^53` se upar JavaScript number me rakhna.

Is chapter ki related problems: `xor-pair-sum-total` (pairs par per-bit ginti, `ones · zeros` ke saath), `distinct-or-of-stretches` (stretches ke kitne alag ORs hain, is baat se ki ek start par OR zyada se zyada 30 baar badalta hai) aur `shortest-stretch-or-at-least-k` (sabse chhota stretch jiska OR target tak pahunche).

Interview follow-ups:

- **Agar sawaal har stretch ke AND ka jod ho to?** Har bit ke liye stretch ke AND me wo tab hai jab har board me ho: bit `b` **wale** boards ke runs gino, aur har run ke liye `L(L + 1) / 2 · 2^b` jodo.
- **Agar har stretch ke XOR ka jod ho to?** Har bit par wo stretches gino jinme bit wale boards ki ginti odd hai: prefix parities se ye (parity 0 wale prefixes) · (parity 1 wale prefixes) hai, khaali prefix samet.
- **Agar sirf theek lambaai `k` ke stretches ginein to?** Lambaai `k` ki sliding window har bit ke counter ke saath use karo: window ke OR me bit `b` tab hai jab counter 0 se upar ho.
- **Agar sawaalon ke beech boards badlein to?** Har bit ke liye andhere runs ka ek structure rakho, jaise har bit ke liye roshan positions ka sorted set; 1 board badalna zyada se zyada 30 sets chhoota hai.
- **Agar patterns me 60 bits ho sakein to?** Jawab 64 bits paar kar sakta hai; 128-bit integers ya modulus use karo.
- **Agar wo stretches ginne hon jinka OR poori row ke OR ke barabar hai to?** Aise stretch me, poore OR ke har lamp ke liye, us lamp wala kam se kam 1 board hona chahiye. Har right end ke liye valid starts ek prefix `0..s(r)` banate hain, aur `r` badhne par `s(r)` sirf right khisakta hai, to har bit ke counter ke saath 2 pointers un sabko `O(30 · n)` me dhoondhte hain.

**Revision card:** har bit `b`: `zero` = bit `b` ke bina boards ke runs par `L(L + 1) / 2` ka jod (aakhri run band karo); `lit = n(n + 1) / 2 − zero`; jawab = `lit · 2^b` ka jod; `O(30 · n)`; sab kuch 64-bit; jawab lagbhag `9.07 · 10^18` tak jaata hai.

**Jab tumhe wo cheezein ginni hon jinme kam se kam 1 khaas item ho, to wo gino jinme ek bhi nahi, aur total se ghatao.**

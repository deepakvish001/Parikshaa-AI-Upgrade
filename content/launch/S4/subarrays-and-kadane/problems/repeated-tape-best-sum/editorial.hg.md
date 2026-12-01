## Samasya

**`n` values `v[1..n]` ka ek pattern diya hai jo ek thaan par lagaatar `k` baar chhapa hai. Ek tukde ka sabse bada jod print karo: thaan par ek doosre ke bagal wali pattiyan, kam se kam 1 patti.**

```
Input:
3 4
2 -5 4

Output:
8
```

Thaan `2 -5 4 2 -5 4 2 -5 4 2 -5 4` hai. Sabse achha tukda pehle `4` se shuru hokar aakhri `2` par khatam hota hai: `4 + 2 - 5 + 4 + 2 - 5 + 4 + 2 = 8`. Koi aur tukda isse behtar nahi karta.

## Samasya samjho

Turant code par mat koodo. Thaan par `10^9 · 10^5 = 10^14` pattiyan ho sakti hain, itni ki unhe dekhna bhi mumkin nahi. Isliye kuch bhi karne se pehle hume samajhna hoga ki **dohraaye gaye pattern ka tukda kaisa dikh sakta hai**, kyunki poora hal wahin se nikalta hai.

Chalo statement ko uske zaroori hisson me todte hain.

- **Pattern** 1 array `v[1..n]` hai. Values positive, negative ya 0 ho sakti hain.
- **Thaan** pattern ko `k` baar likha hua hai, copy ke baad copy, bina gap ke. Ek copy ki patti `n` agli copy ki patti 1 ke theek bagal me hai.
- **Tukda** thaan par padosi pattiyon ka ek stretch hai. Ye ek copy me shuru hokar kisi baad wali copy me khatam ho sakta hai. Isme **kam se kam 1 patti** hai.
- **Tukde ki value** uski pattiyon ka jod hai.
- **Hum 1 number print karte hain**, kisi bhi tukde ki sabse badi value.

> **Note:** Interview me sabse pehle poochho "kya tukda ek copy se agli copy me ja sakta hai?" aur "kya tukda khaali ho sakta hai?". Agar tukdon ko 1 copy ke andar hi rehna hota, to `k` ka koi matlab hi nahi hota. Agar khaali tukda allowed hota, to jawab kabhi 0 se neeche nahi jaata. Yahan pehle ka jawab haan hai aur doosre ka nahi.

Hal ka dhaancha, hal jaane se pehle:

```
read n, k and v -> study 1 or 2 copies of v -> use k with a formula -> print 1 number
```

### Input ke sawaal

- Pattern kitna lamba? **1 se 10^5 pattiyon tak.**
- Kitni copies? **1 se 10^9 tak.** To hum thaan kabhi bana nahi sakte.
- Ek value kitni badi? **-10^4 se 10^4 tak.** Ye 0 bhi ho sakti hai aur negative bhi.
- Kya `k` 1 ho sakta hai? **Haan.** Tab thaan bas pattern hai, aur kuch ghoom kar nahi judta.
- Kya har value negative ho sakti hai? **Haan.** Tab sabse achha tukda sabse badi akeli patti hai.

### Output ke sawaal

- Kitne numbers? **1.**
- Kya ye negative ho sakta hai? **Haan,** jab har patti me paisa doobta hai.
- Kya ye 0 ho sakta hai? **Haan,** jaise jab har value 0 ho.
- Ye kitna bada ho sakta hai? Poora thaan sabse achha tukda ho sakta hai. Wo `10^4` tak ki `k · n` pattiyan hain, yaani `10^9 · 10^5 · 10^4 = 10^18` tak. Signed 64-bit number lagbhag `9.2 · 10^18` tak rakhta hai, to C++ me `long long` aur Java me `long` kaafi hain, aur `int` (lagbhag `2.1 · 10^9`) bahut chhota hai. 1 copy ki value bhi, `10^9` tak, `int` ke kinaare ke paas hai, aur `(k - 2) · total` use turant paar kar jaata hai.

Ab pata hai kya dhoondhna hai. Chalo dekhte hain ki dohraaye gaye pattern ka tukda kaise bartaav karta hai.

## Hal tak pahuncho

Chalo kuch thaan haath se dekhte hain.

**Example 1:** Sample 1, `v = 2 -5 4`, `k = 4` → `8`.

**Kyun ye example?** 1 copy ki value `2 - 5 + 4 = 1` hai, 0 se thodi zyada. Sabse achha tukda kai copies par chalta hai: ye copy 1 ke ant ke paas shuru hota hai aur copy 4 ki shuruaat ke paas khatam. Ye dikhata hai ki beech ki poori copies madad kar sakti hain.

**Example 2:** Sample 2, `v = 3 -7 -2 4`, `k = 3` → `7`.

**Kyun ye example?** 1 copy ki value `-2` hai. Sabse achha tukda `4 3` hai: ek copy ki aakhri patti aur agli copy ki pehli patti. Ye copies ke beech ki seema paar karta hai par koi poori copy nahi leta, kyunki poori copy 2 ka nuksaan karti.

**Example 3:** Sample 3, `v = 4 -6 1 -2 5`, `k = 1` → `5`.

**Kyun ye example?** Sirf 1 copy ke saath kuch ghoom kar nahi judta. Dono chhor `5` aur `4` achhe hain, aur unhe jodna 9 deta, par patti 5 thaan ki aakhri patti hai. Ye check karta hai ki `k = 1` alag se sambhala jaaye.

**Example 4:** `v = -1 -2 -3`, `k = 2` → `-1`.

**Kyun ye example?** Har patti me paisa doobta hai. Sabse achha tukda akeli patti `-1` hai. Jo hal apna best 0 se shuru karta hai wo 0 print karta hai, jo kisi tukde ki value nahi hai.

Chalo Example 1 ko dheere se chalate hain, thaan ki pehli patti se. Hum thaan likhte hain aur har patti ke liye wo sabse achha tukda jo theek wahan khatam hota hai (Kadane ki running value): pichhle tukde ki value positive ho to use badhao, warna naya shuru karo.

| thaan ki patti | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| value | 2 | -5 | 4 | 2 | -5 | 4 | 2 | -5 | 4 | 2 | -5 | 4 |
| yahan khatam best | 2 | -3 | 4 | 6 | 1 | 5 | 7 | 2 | 6 | 8 | 3 | 7 |

- Patti 1: `2` se shuru.
- Patti 2: `2 > 0`, badhao: `2 - 5 = -3`.
- Patti 3: `-3` positive nahi, naya shuru: `4`.
- Patti 4: badhao: `4 + 2 = 6`.
- Patti 5: badhao: `6 - 5 = 1`.
- Patti 6: badhao: `1 + 4 = 5`.
- Patti 7: `5 + 2 = 7`. Patti 8: `2`. Patti 9: `6`. Patti 10: `8`. Patti 11: `3`. Patti 12: `7`.

Aakhri row me sabse badi value **8** hai, patti 10 par. Us row ka pattern dekho: patti 4 se aage har copy 3 patti pehle wali values me theek 1 jodti hai (`6 → 7 → 8`, `1 → 2 → 3`, `5 → 6 → 7`). Wo 1 hi 1 copy ki value hai.

Ab Example 2, `3 -7 -2 4` `k = 3` ke saath:

| patti | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| value | 3 | -7 | -2 | 4 | 3 | -7 | -2 | 4 | 3 | -7 | -2 | 4 |
| yahan khatam best | 3 | -4 | -2 | 4 | 7 | 0 | -2 | 4 | 7 | 0 | -2 | 4 |

Yahan patti 5 se values theek dohraati hain: `7, 0, -2, 4` baar-baar. Extra copies kuch nahi jodti, kyunki ek copy ki value 0 se kam hai. Sabse achha, **7**, pehli 2 copies me hi mil jaata hai.

Observations:

- **Tukde ki 2 me se 1 shakal hoti hai.** Ya to wo 1 copy ke andar hai, ya wo ek copy ki **poonchh** (pattiyan `i..n`), phir kuch **poori copies**, phir baad ki copy ka **sir** (pattiyan `1..j`) hai.
- **Har tukda jo zyada se zyada 2 padosi copies chhoota hai, do baar likhe `v` ka ek stretch hai.** To `v + v` par, lagaatar 2 copies par, Kadane un sabko dekh leta hai, ghoomne wale bhi.
- **Beech ki ek poori copy tukde ko `total` se badalti hai**, yaani 1 copy ki value se. Agar `total > 0` to wo madad karti hai, aur hume jitni aa sakein utni chahiye. Agar `total ≤ 0` to wo madad nahi karti, aur hume ek bhi nahi chahiye.
- **To `k` sirf isse maayne rakhta hai ki kitni poori copies aa sakti hain**: poonchh aur sir ke beech zyada se zyada `k - 2`.
- **`k = 1` khaas hai.** Doosri copy hai hi nahi, to koi poonchh kisi sir se nahi jud sakti.

**Pehle ek galat raasta.** "Thaan lamba hai, to sabse achha tukda 2 copies ka best plus baaki saari copies hai": hamesha `best2 + (k - 2) · total` print karo. Example 2 par `best2 = 7`, `total = -2`, `k = 3`, to ye `7 + 1 · (-2) = 5` print karta hai. **Lekin ye galat jawab hai!** Jawab 7 hai. `-2` ki copy jodna tukde ko bura banata hai, aur khareedaar ko use lene ke liye koi majboor nahi karta. **Seekh: beech ki copies sirf tab jodo jab 1 copy ki value 0 se zyada ho. Jo formula "poora `k` use karta hai" wo apne aap sahi nahi hota.**

**Doosra galat raasta.** "Thaan ka tukda 1 copy ka sabse achha tukda plus extra poori copies hai": sirf `v` par Kadane, phir `total > 0` hone par `(k - 1) · total` jodo. Example 1 par `2 -5 4` par Kadane `4` deta hai, aur `4 + 3 · 1 = 7`. **Lekin ye galat jawab hai!** Jawab 8 hai. Sabse achha tukda copy ke ant wale `4` se shuru hota hai aur baad ki copy ki shuruaat wale `2` par khatam; akeli copy kabhi ant aur shuruaat ko bagal-bagal nahi dekhti. **Seekh: dohraaye pattern me copies ke beech seemaayein hoti hain, aur sabse achha tukda unke aar-paar baithna pasand karta hai. 2 copies dekho, 1 nahi.**

**Teesra galat raasta.** "Hamesha 2 copies par Kadane chalao, ye zyada surakshit hai." Example 3 par, `k = 1` ke saath, `4 -6 1 -2 5 4 -6 1 -2 5` par Kadane `5 + 4 = 9` dhoondhta hai. **Lekin ye galat jawab hai!** Jawab 5 hai: `k = 1` par ghoom kar jaane ke liye doosri copy hai hi nahi. **Seekh: 2-copy wali chaal ko kam se kam 2 copies chahiye. Pehle `k = 1` check karo.**

### Brute force

Sabse seedha sahi idea kahani ke saath chalta hai: poore thaan par patti-dar-patti chalo, aur us par Kadane chalao. Thaan ko rakhne ki bhi zaroorat nahi: thaan ki patti `i` hai `v[i mod n]` (0-based).

```
cur = 0, best = smallest value
repeat k times:
    for i = 0 .. n - 1:
        cur = (cur > 0) ? cur + v[i] : v[i]
        best = max(best, cur)
print best
```

Ye saaf taur par sahi hai: ye asli thaan par Kadane hai. Chhote `n · k` ke liye ye achha checker hai.

Ye kitna dheema hai? Ye `k · n` steps karta hai. `k = 10^9` aur `n = 10^5` ke saath ye `10^14` steps hain. Ek second me lagbhag `10^9` seedhe steps ke hisaab se ye `10^5` seconds hain, ek poore din se zyada, 1 second ki limit ke saamne. Thaan ko array ki tarah banana aur bhi bura hoga: `10^14` numbers kisi memory me nahi aate.

Barbaadi kahan hai? Upar ki tables dikhati hain. Pehli 2 copies ke baad har nayi copy ya to sab kuch me theek `total` jodti hai (jab `total > 0`) ya kuch nahi badalti (jab `total ≤ 0`). Brute force `10^14` steps kharch karta hai 1 aise number ko jaanne ke liye jo hum O(n) me nikaal sakte hain.

### Optimal

Sirf 1 ya 2 copies dekho, aur `k` ko ek formula se use karo.

**Step 1: 1 copy ki value.** `total = v[1] + ... + v[n]`.

**Step 2: `k = 1`.** Thaan `v` hai. `v` par seedha Kadane chalao aur print karo.

**Step 3: `k ≥ 2`.** Lagaatar 2 copies par Kadane chalao, `v` ke baad `v`. Natije ko `best2` kaho. Ye har us tukde ko dhakta hai jo zyada se zyada 2 padosi copies chhoota hai.

**Step 4: beech ki copies.** Agar `total > 0`, to `best2 + (k - 2) · total` print karo. Warna `best2` print karo.

Chalo 3 samples check karte hain.

- Example 1: `total = 1`, `2 -5 4 2 -5 4` par Kadane `best2 = 6` deta hai (tukda `4 2`). `total > 0`, to jawab `6 + (4 - 2) · 1 = 8` hai. Ye 12-patti wali table se milta hai.
- Example 2: `total = -2`, 2 copies par Kadane `best2 = 7` deta hai (`4 3`). `total ≤ 0`, to jawab `7` hai.
- Example 3: `k = 1`, `4 -6 1 -2 5` par Kadane `5` deta hai.

Aur Example 4, `-1 -2 -3` `k = 2` ke saath: `total = -6`, 2 copies par Kadane har patti par naya shuru karta hai aur best `-1` hai. Kadane ka best sabse chhoti value se shuru hota hai, to negative jawab bina kisi special case ke nikalta hai.

**`total ≤ 0` par ye sahi kyun hai?** Koi bhi tukda lo. Agar wo zyada se zyada 2 padosi copies chhoota hai, to `v + v` par Kadane ne use dekha. Agar wo zyada chhoota hai, to wo ek poonchh, phir `t ≥ 1` poori copies, phir ek sir hai. Poori copies hata do: jo bachta hai wo ek poonchh ke baad ek sir hai, jo 2 copies me aa jaata hai, aur uski value purani value minus `t · total` hai. Kyunki `total ≤ 0`, copies hataane se value kam nahi hui. To koi tukda `best2` ko nahi harata.

**`total > 0` par ye sahi kyun hai?** Pehle, 2 copies ka sabse achha tukda unke beech ki seema paar karta hai. Copy 1 ke andar koi tukda lo, patti `i` se patti `j` tak. Uska ant copy 2 ki patti `j` tak kheencho. Isse copy 1 ki pattiyan `j + 1..n` aur copy 2 ki pattiyan `1..j` judti hain, jo milkar theek 1 poori copy hain: `+ total > 0`. To 1 copy ke andar ka tukda kabhi 2 copies ka sabse achha nahi hota; copy 2 ke andar ke tukde ke liye bhi yahi, uski shuruaat peeche kheench kar. To `best2` ek poonchh plus ek sir hai: `best2 = bestTail + bestHead`. Poore thaan par koi bhi tukda zyada se zyada "sabse achhi poonchh, phir `t` poori copies, phir sabse achha sir" hai, `t ≤ k - 2` ke saath, jiski value zyada se zyada `bestTail + (k - 2) · total + bestHead = best2 + (k - 2) · total` hai. Aur ye value milti bhi hai: sabse achhi poonchh copy 1 ke ant me rakho, saari `k - 2` beech ki copies, aur sabse achha sir copy `k` ki shuruaat me.

**Ise dekhne ka ek aur tareeka, 4 numbers ke saath.** Tum `best1` (`v` par Kadane), `bestHead` (`v` ka sabse bada prefix sum), `bestTail` (`v` ka sabse bada suffix sum) aur `total` bhi nikaal sakte ho. Tab `k ≥ 2` ke liye jawab hai `max(best1, bestTail + bestHead + (k - 2) · max(total, 0))`. Example 1 par ye `max(4, 4 + 2 + 2 · 1) = 8` hai. Jawab wahi hai, tukde ki 2 shakalon se bana. Hum 2-copy Kadane use karte hain kyunki ye bina case analysis ka 1 loop hai, par ye roop jaanna achha hai: jab copies ek jaisi na hon, ya jab `k` har query me badle, tab yahi kaam aata hai.

> **Note:** 2 copies par Kadane ke liye naya array nahi chahiye. Index `i` ko `0` se `2n - 1` tak chalao aur `v[i % n]` padho. Isse memory O(n) rehti hai aur `k = 1` ke liye 1 copy par jaana aasan hai: bas `i` ko `0` se `n - 1` tak chalao.

**Complexity ke dabbe.** Brute force O(n · k) hai. Sorting kuch nahi deti: pattiyon ko apne kram me rehna hai. Binary search ko kuch monotone chahiye, aur sabse achha tukda monotone nahi hai. O(n) ka matlab pattern par ginti ke passes, aur wahi hamare paas hai: `total` ke liye 1 pass, zyada se zyada `2n` pattiyon par 1 Kadane pass. O(n) se behtar nahi ho sakta, kyunki pattern padhna to padega hi.

**C++.**

```cpp
long long total = 0;
for (int i = 0; i < n; i++) total += v[i];
int cells = (k == 1) ? n : 2 * n;
long long cur = 0, best2 = LLONG_MIN;
for (int i = 0; i < cells; i++) {
    long long x = v[i % n];
    cur = (cur > 0) ? cur + x : x;
    best2 = max(best2, cur);
}
long long ans = best2;
if (k >= 2 && total > 0) {
    ans = best2 + (k - 2) * total;
}
```

`k` ek `long long` me padha jaata hai, to `(k - 2) * total` 64-bit product hai. Agar `k` aur `total` dono `int` hote, to product `ans` me pahunchne se pehle hi overflow ho jaata; C++ me signed `int` overflow undefined behaviour hai, to program kuch bhi print kar sakta hai.

**Java.**

```java
long total = 0;
for (int i = 0; i < n; i++) total += v[i];
int cells = (k == 1) ? n : 2 * n;
long cur = 0, best2 = Long.MIN_VALUE;
for (int i = 0; i < cells; i++) {
    long x = v[i % n];
    cur = (cur > 0) ? cur + x : x;
    best2 = Math.max(best2, cur);
}
long ans = best2;
if (k >= 2 && total > 0) {
    ans = best2 + (k - 2) * total;
}
```

Yahan bhi `k` ek `long` hai. Java me jo `int` product `2^31 - 1` paar kare wo bina kisi error ke ghoom jaata hai, to 2 `int` values ke saath `(k - 2) * total` chupchaap galat number print karta hai. `k = 10^9` aur `total = 30` ke saath asli beech wala hissa `29,999,999,940` hai, jise koi `int` nahi rakh sakta.

## Code likho

Agar tukde ki 2 shakalein saaf hain, to code chhota hai. Pehle sanity checks:

- Kya `k = 1` sirf 1 copy par Kadane se sambhala gaya hai?
- `k ≥ 2` ke liye, kya Kadane theek `2n` pattiyon par chalta hai, `v[i % n]` padhkar?
- Kya Kadane apna best sabse chhoti value se shuru karta hai aur kam se kam 1 patti leta hai?
- Kya step "`cur > 0` par badhao, warna naya shuru" hai?
- Kya `k - 2` beech ki copies sirf `total > 0` par judti hain?
- Kya `k`, `total`, `best2` aur `ans` sab 64-bit hain, taaki product `(k - 2) * total` bhi 64-bit ho?

**Input ke size ke baare me.** Pattern me `10^5` tak values hain, zyada se zyada lagbhag 700 KB input. C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, Java chhoti `In` class (`StringTokenizer` ke saath ek `BufferedReader`). Output 1 number hai.

**Python ke baare me.** Python integers kabhi overflow nahi hote, to `(k - 2) * total` bina kisi dhyaan ke exact hai. Kadane loop zyada se zyada `2 · 10^5` pattiyon par chalta hai, jo ek second se kaafi kam leta hai. Reference apna best sabse chhoti value ki jagah `v[0]` se shuru karta hai: koi bhi akeli patti valid tukda hai, to best kam se kam `v[0]` hai, aur Kadane isse bada jo bhi ho dhoondh lega.

**JavaScript ke baare me.** Ek Number poore numbers ko sirf `2^53` tak, lagbhag `9 · 10^15` tak, theek-theek rakhta hai. 2 copies par Kadane `2 · 10^9` se neeche rehta hai, to wahan Numbers theek hain, par aakhri jawab `10^18` tak ja sakta hai. Isliye aakhri step `BigInt` use karta hai: `BigInt(best2) + BigInt(k - 2) * BigInt(total)`.

**Brute force ke saamne test karo.** `n ≤ 8`, `k ≤ 6` aur `-9..9` ki values wala stress test, asli thaan par Kadane se milaakar, "hamesha copies jodo" wala bug tabhi pakad leta hai jab kisi pattern ka total negative ho, aur "sirf 1 copy" wala bug tabhi jab sabse achha tukda ghoom kar jude. "Hamesha 2 copies" wala bug pakadne ke liye `k = 1` ka ek mode jodo. Ye `int` overflow nahi pakdega, kyunki chhota `k` chhote jawab deta hai; uske liye jaan-boojh kar `10^9` ke paas `k` wala test chahiye, isliye hidden tests me aise kai hain.

[[code-tabs]]

C++ aur Java code step-dar-step milte hain: pattern aur uska total padho, `n` ya `2n` pattiyon par Kadane chalao, phir beech ki copies jodo jab wo madad karein. C version wahi program hai `scanf` aur `printf("%lld")` ke saath. JavaScript Kadane wala hissa Numbers se karta hai aur sirf aakhri formula `BigInt` se.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain. Hum Kadane ko pattern ki 2 copies par chalte dekhte hain, aur phir formula ko beech ki copies jodte.

[[visual:roll-dry-run]]

2 copies `2 -5 4 2 -5 4` par har patti par khatam hone wala sabse achha tukda `2, -3, 4, 6, 1, 5` hai, aur ab tak ka best `6` banta hai. 1 copy ki value 1 hai, to `6 + 2 · 1 = 8` print hota hai.

**Time complexity:** `total` jodne ke liye 1 pass, aur zyada se zyada `2n` pattiyon par 1 Kadane pass, to O(n). `n = 10^5` ke liye ye lagbhag `3 · 10^5` seedhe steps hain, thaan par chalne ke `10^14` tak ke saamne.

**Space complexity:** pattern ke liye O(n). 2 copies kabhi rakhi nahi jaatin; `i % n` unhe padhta hai.

Dilchasp observations:

- **Dohraaya gaya array 2 copies aur 1 number se tay hota hai.** Tukda jo bhi kar sakta hai wo ya to 2 padosi copies ke andar hai ya wahi plus kuch poori copies, aur poori copies sab ki value ek hi `total` hai.
- **`total` ka sign hi switch hai.** Positive: har beech ki copy lo. Zero ya negative: ek bhi mat lo. Beech me kuch nahi.
- **Kadane ka niyam nahi badla.** Ab tak ka tukda positive ho to badhao, warna naya shuru karo, aur best ko kabhi 0 se shuru mat karo. Bas jis array par wo chalta hai wo lamba hai.
- **Jawab input se kahin tez badhta hai.** `10^4` ki `10^5` values `10^18` ka jawab deti hain. Bada `k` wahi jagah hai jahan 64 bits ek majboori ban jaate hain.
- **Jab `total > 0` ho, 2 copies ka sabse achha tukda hamesha seema paar karta hai.** Isiliye `best2 + (k - 2) · total` ek asli tukda hai: `best2` ki poonchh aur sir beech ki copies ke dono taraf baithte hain.

Humne kaise test kiya:

- Asli thaan par Kadane (brute force) ne chhote `n · k` wala har test check kiya.
- Achhe chhor, beech me nuksaan aur negative `total` wale patterns nuksaan karne wali copies jodne ko pakadte hain.
- Achhe chhor aur chhote positive `total` wale patterns sirf 1 copy par Kadane ko pakadte hain.
- Wahi patterns `k = 1` ke saath sirf 1 copy hone par 2 copies chalane ko pakadte hain.
- Positive `total` ke saath `10^9` ke paas `k`, aur har jagah `10^4` wala pattern (jawab `10^18` hai), `int` product ko pakadte hain.
- Aise patterns jahan har value negative hai, aur har value `-10^4` hai, 0 se shuru best ko pakadte hain.
- Ek pattern jiska `total` theek 0 hai, `total > 0` wali jaanch ko uske kinaare par check karta hai.
- `k = 10^9` ke saath `n = 10^5` thaan par chalne ko pakadta hai: usme ek din se zyada lagega.

Aam galtiyan:

- `total ≤ 0` hone par bhi `(k - 2) · total` jodna.
- Sirf 1 copy par Kadane chalana, to tukda kabhi ek copy se agli me ghoom kar nahi jaata.
- `k = 1` par 2 copies par Kadane chalana.
- `(k - 2) * total` ko 2 `int` values se nikaalna, to ye `long long` tak pahunchne se pehle overflow ho jaata hai.
- Best ko 0 se shuru karna.
- Thaan banana, ya us par patti-dar-patti chalna.

Is chapter ki judi problems: `circular-ring-best-sum` (ek pattern jiska ant uski shuruaat se ek baar judta hai, ring ki tarah: "tukda ghoom sakta hai" wala wahi idea theek 1 copy ke saath), `strip-best-rectangle` (2D problem ke andar Kadane) aur `best-stretch-min-length-k` (Kadane jab tukde me kam se kam `k` elements hone chahiye).

Interview follow-ups:

- **Kya tum print kar sakte ho ki sabse achha tukda kahan shuru aur kahan khatam hota hai?** Track karo ki Kadane ka current tukda kahan shuru hua, 2 copies ki ek patti ki tarah. Jab `total > 0`, tukda copy 1 ki us patti se shuru hota hai aur copy 2 ki jagah copy `k` ki milti-julti patti par khatam hota hai.
- **Agar kai sawaal hon, har ek ka apna `k`?** `best1`, `best2` aur `total` ek baar nikaalo. Tab har sawaal O(1) hai: `k = 1` ke liye `best1`, warna `total > 0` par `best2 + max(0, k - 2) · total`, warna `best2`.
- **Agar thaan ek band loop ho, to copy `k` ki aakhri patti copy 1 ki pehli patti ko chhoo le?** Tab thaan `k · n` pattiyon ki ek ring hai. Agar `total > 0`, to poora thaan ek ummeedwar hai; warna Kadane ka ring version use karo: seedhe best aur `k · total` minus sabse bure tukde me se bada.
- **Agar copies baari-baari aayein: pattern, phir ulta pattern?** Tab 2 copies milkar `2n` pattiyon ka 1 naya pattern banti hain jo `k / 2` baar dohraata hai. Use hal karo, aur odd `k` ko ant me 1 extra copy se sambhalo.
- **Agar hume tukde ki sabse chhoti value chahiye ho to?** Har sign palat do, wahi problem hal karo, aur jawab wapas palat do.

**Revision card:** `k = 1`: `v` par Kadane. `k ≥ 2`: `v + v` par Kadane `best2` deta hai; `(k - 2) · total` sirf `total > 0` par jodo. O(n). Har jagah 64-bit, jawab `10^18` tak. Nuksaan wali copies kabhi mat jodo, kabhi 1 copy par mat ruko, 1 copy ho to kabhi 2 copies mat lo.

**Jab koi array kai baar dohraaye, 2 copies ke beech ki seema dekho aur poochho ki 1 poori copy ki value kya hai; ye 2 baatein tay karti hain ki baaki copies kya kar sakti hain.**

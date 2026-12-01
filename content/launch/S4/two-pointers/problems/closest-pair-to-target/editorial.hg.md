## Samasya

**`n` bore ke wajan `w[1..n]` non-decreasing order me diye hain aur ek test wajan `T`. 2 alag bore chuno jinka kul `T` ke jitna ho sake utna paas ho. Farak aur 2 wajan print karo. Tie par chhota kul jeet ta hai, phir halka pehla bora.**

```
Input:
6 17
2 5 8 11 14 20

Output:
1 2 14
```

Koi pair theek 17 nahi banata. Kul 16 (2 + 14 aur 5 + 11) 1 se chookte hain, aur koi isse behtar nahi. Dono pairs ka kul 16 hai, to tie us pair ko jaata hai jiska bora halka hai: 2 aur 14.

## Samasya samjho

Turant code par mat koodo. "Sabse paas" wali problem ke 3 hisse hote hain: kya naapa jaata hai, kya print hota hai, aur tie par kya hota hai. Chalo har ek pakka karte hain.

**Kya naapa jaata hai.** Bore ke pair `i < j` ke liye target se doori `|w[i] + w[j] − T|` hai. 16 ka kul aur 18 ka kul dono 17 se 1 door hain. Absolute value "bahut halka" aur "bahut bhaari" ko barabar ginti hai.

**Kya print hota hai.** 3 numbers: sabse chhoti doori, chune hue pair ka halka wajan, aur bhaari wajan. Hum **wajan** print karte hain, positions nahi. To agar 2 bore dono 5 kg ke hain, to farak nahi padta ki humne kaunsa "use" kiya.

**Tie par kya hota hai.** Statement 2 niyam deta hai, is kram me:

- **Same doori: chhota kul jeet ta hai.** Agar 16 aur 18 dono 17 se 1 door hain, to 16 kul wala pair jeet ta hai.
- **Kul bhi same: halka pehla bora jeet ta hai.** 2 + 14 aur 5 + 11 dono ka kul 16 hai, aur 2 5 se halka hai, to 2 aur 14 jeet te hain.

Ye 2 niyam jawab ko unique banate hain. Inke bina sample 1 ke 2 sahi jawab hote, aur judge unhe seedhe comparison se check nahi kar paata.

"2 alag bore" me ek aur niyam chhupa hai: **1 bora do baar use nahi ho sakta.** Agar `T = 10` aur 5 kg ka 1 bora hai, to "5 + 5" pair nahi hai. Agar 5 kg ke 2 bore hain, to hai.

Hal ka dhaancha, hal jaanne se pehle:

```
read n, T, w (sorted) -> look at pairs i < j -> keep the best by (distance, total, lighter weight) -> print it
```

> **Note:** Jab problem "sabse paas" maange, to code se pehle tie ka niyam ek tuple ki tarah likho: yahan (doori, kul, halka wajan), sabse chhota pehle. Tuple 3 angrezi niyamon ko 1 comparison bana deta hai, aur ek baar likh lene ke baad niyamon ka kram galat karna mushkil hai.

### Input ke baare me sawaal

- Kitne bore? **2 se 2 · 10^5 tak.** To hamesha kam se kam 1 pair hai.
- Kya list sorted hai? **Haan, non-decreasing.** Ye tohfa hai; hum ise use karenge.
- Kya 2 wajan barabar ho sakte hain? **Haan.** Barabar wajan alag bore hain.
- Ek bora kitna bhaari? **1 se 10^9 kg tak.**
- `T` kitna bada? **1 se 2 · 10^9 tak.** 2 bore ka kul zyada se zyada 2 · 10^9 hai, aur doori bhi lagbhag 2 · 10^9 tak. Ye 32-bit `int` ke bilkul kinare par hai, to hum kul aur doori ke liye `long long` / `long` use karte hain.

### Output ke baare me sawaal

- Kya hamesha jawab hai? **Haan.** `n ≥ 2`.
- Kya doori 0 ho sakti hai? **Haan,** jab koi pair theek `T` banata hai. Hum phir bhi 0 aur pair print karte hain.
- Kya kai output sahi ho sakte hain? **Nahi.** 2 tie niyam wajan tay karte hain.

Chhote sawaal, par har ek code ko shakal deta hai: 64-bit type, loop ki shart (2 alag bore), aur comparisons ka kram.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `n = 6, T = 17`, wajan `2 5 8 11 14 20` → `1 2 14`.

**Kyun ye example?** Koi pair `T` nahi banata, 2 pairs same kul par tie hain, aur best pair 2 padosi nahi hain. Isme 15 pairs hain, haath se check karne layak kam.

**Example 2:** `n = 4, T = 12`, wajan `3 4 7 10` → `1 4 7`.

**Kyun ye example?** Isme `T` se neeche ke kul (4 + 7 = 11) aur upar ke kul (3 + 10 = 13) ka tie hai. Dono 1 door hain. Niyam "chhota kul jeet ta hai" 11 chunta hai. Jo hal niyam ulta karta hai wo `1 3 10` print karta hai.

**Example 3:** `n = 3, T = 10`, wajan `1 5 10` → `1 1 10`.

**Kyun ye example?** Beech ka bora, 5, theek 10 banata agar use do baar use kar sakte. Nahi kar sakte. Asli best 1 + 10 = 11 hai. Jo loop 2 pointers ko milne deta hai aur `w[l] + w[l]` jodta hai, wo `0 5 5` print karta hai, aisa pair jo maujood hi nahi.

Chalo Example 1 par index 0 se shuru karte hain aur har pair aazmate hain:

- 2 ke saath: `2 + 5 = 7` (10 door), `2 + 8 = 10` (7), `2 + 11 = 13` (4), `2 + 14 = 16` (1), `2 + 20 = 22` (5).
- 5 ke saath: `5 + 8 = 13` (4), `5 + 11 = 16` (1), `5 + 14 = 19` (2), `5 + 20 = 25` (8).
- 8 ke saath: `8 + 11 = 19` (2), `8 + 14 = 22` (5), `8 + 20 = 28` (11).
- 11 ke saath: `11 + 14 = 25` (8), `11 + 20 = 31` (14).
- 14 ke saath: `14 + 20 = 34` (17).

Sabse chhoti doori 1 hai, `2 + 14` aur `5 + 11` se, dono ka kul 16. Halka pehla bora 2 hai. Jawab: `1 2 14`. Yahi brute force hai: saare pairs aazmao, best tuple rakho.

Observations:

- **Best pair hamesha 2 padosi nahi hota.** 2 aur 14 4 jagah door hain. Sirf `w[i] + w[i + 1]` check karna lalchaane wala shortcut hai, aur galat hai.
- **List sorted hai, to kul kaam ke tareeke se order me hain.** Left bora fix karo: right bora bhaari hone par kul sirf badhta hai. Right bora fix karo: left bora bhaari hone par kul sirf badhta hai.
- **"Bahut halka" aur "bahut bhaari" batate hain kis taraf jaana hai.** Agar kul `T` se neeche hai, to bhaari pair chahiye. Upar hai, to halka.

### Brute force

Seedha tareeka har pair aazmata hai.

```
best = (infinity, 0, 0)
for i = 1 to n:
    for j = i + 1 to n:
        key = (|w[i] + w[j] - T|, w[i] + w[j], w[i])
        if key < best: best = key, remember w[i], w[j]
print best distance, the 2 weights
```

Ye sahi hai: `j > i` bore ko alag rakhta hai, aur tuples compare karna 3 niyam kram se lagata hai. List sorted hai, to `w[i] ≤ w[j]`, yaani `w[i]` pair ka halka bora hai.

Ye kitna dheema hai? Ye `n · (n - 1) / 2` pairs check karta hai: `n = 2 · 10^5` par lagbhag **2 · 10^10**. Ye kai second hai, 1 second ki limit ke saamne. Chhote tests ke liye ye hamara `brute.py` hai.

### Optimal

Order ka faayda uthao. `l` ko sabse halke bore par aur `r` ko sabse bhaari par rakho. Kul `s = w[l] + w[r]` dekho, use ab tak ke best se compare karo, aur phir tay karo kaunsa bora hamesha ke liye hataya ja sakta hai.

**Agar `s < T`:** pair bahut halka hai. Sabse halke bore `w[l]` ko khel me bache kisi bhi bore ke saath jodo: wo sab zyada se zyada `w[r]` hain, to har aisa kul zyada se zyada `s` hai, jo pehle hi `T` se neeche hai. In me se har kul `T` se kam se kam utna door hai jitna `s`. To `w[l]` abhi check kiye pair ko kabhi hara nahi sakta, sivaay barabar achha hone ke, aur neeche dekhenge ki tie bhi safe hain. `w[l]` hatao: `l++`.

**Agar `s ≥ T`:** pair bahut bhaari hai, ya theek. Ulti taraf ke wahi tark se, `w[r]` kisi halke partner ke saath kam se kam `s` ka kul deta hai, to upar ki taraf `T` se kam se kam utna door. `w[r]` hatao: `r--`.

Har kadam 1 kul check karta hai aur 1 bora hatata hai. Jab `l` aur `r` milte hain, 1 bora bachta hai, aur 1 bora pair nahi bana sakta. Ruko.

Chalo Example 1, `2 5 8 11 14 20` aur `T = 17` par chalte hain:

- `l = 0, r = 5`: `2 + 20 = 22`, 5 door. Ab tak ka best: `(5, 22, 2)`. 22 ≥ 17, to 20 hatao: `r = 4`.
- `l = 0, r = 4`: `2 + 14 = 16`, 1 door. Behtar: `(1, 16, 2)`. 16 < 17, to 2 hatao: `l = 1`.
- `l = 1, r = 4`: `5 + 14 = 19`, 2 door. Behtar nahi. 14 hatao: `r = 3`.
- `l = 1, r = 3`: `5 + 11 = 16`, 1 door. Same doori, same kul, par 5 2 se bhaari hai: behtar nahi. 5 hatao: `l = 2`.
- `l = 2, r = 3`: `8 + 11 = 19`, 2 door. Behtar nahi. 11 hatao: `r = 2`.
- `l = 2 = r`: ruko.

Hum `1 2 14` print karte hain. 15 ki jagah sirf 5 kul check hue, aur 16 par tie wale 2 pairs dono dekhe gaye.

**Tie ke niyamon ke saath bhi best pair kabhi kyun nahi chhootta?** Jeetne wala pair lo, kul `s*` aur doori `d*` ke saath. Maan lo wo positions `p < q` par hai, aur `p` sabse left position hai jo jeetne wala pair shuru kar sakti hai.

- Pehle maano `s* ≤ T`. Kya `l` ke `p` tak pahunchne se pehle `r` `q` se neeche ja sakta hai? `r` sirf tab chalta hai jab `w[l] + w[r] ≥ T`. `l ≤ p` aur `r = q` ke saath kul zyada se zyada `w[p] + w[q] = s* ≤ T` hai. Ye `T` ke barabar sirf tab ho sakta hai jab `s* = T`, aur tab `(l, q)` wala pair khud ek exact pair hai jisme `w[l] ≤ w[p]`, jise scan ne abhi check kiya: wo kam se kam utna hi achha jeetne wala hai. Nahi to kul `T` se neeche hai, aur `r` nahi chalta. To `l` `p` tak pahunchta hai jab `r ≥ q`. Ab `l` `p` ko tabhi chhodta hai jab `w[p] + w[r] < T`. Wo kul kam se kam `s*` hai, aur `T` se neeche, to zyada se zyada `d*` door; kyunki `d*` sabse chhoti doori hai, wo theek `s*` hai, jeetne wala kul jeetne wale halke bore ke saath. Scan use check karta hai.
- Agar `s* > T`, to ulta tark kaam karta hai, `r` pehle `q` tak pahunchta hai.

To jeetne wale (doori, kul, halka wajan) wala koi pair hamesha check hota hai, aur tuple comparison use rakhta hai. Kyunki hum wajan print karte hain, positions nahi, itna kaafi hai.

Ab lalchaane wale galat raaste.

Pehla hai "list sorted hai, to sabse paas wala pair padosi hi hoga". Ye classic "sabse paas ke 2 numbers" wali baat jaisa lagta hai, jahan padosi sach me jawab hote hain. **Lekin ye galat jawab hai!** Yahan hume `T` ke paas kul chahiye, ek doosre ke paas 2 values nahi. Example 1 me padosiyon ke kul 7, 13, 19, 25 aur 34 hain, aur unme best, 19, 2 door hai. Asli jawab 1 door hai. Seekh: "sorted" alag sawaal ki alag tareeke se madad karta hai. Padosi "sabse paas ki values" ka jawab dete hain; 2 sire "sabse paas ka kul" ka.

Doosra hai tie ka niyam ulta likhna. "Bada pasand karo" sochte hue `s > bs` likhna, ya tie bhaari bore se todna, aasan hai. Example 2 par ye `1 3 10` print karta hai. Niyam ek baar aur padho aur use tuple banao: chhoti doori, phir chhota kul, phir halka bora.

Teesra hai loop `while (l <= r)`. Jab `l` aur `r` milte hain, ye `w[l] + w[l]` check karta hai: 1 bora kaante par do baar. Example 3 par scan `l = r = 1` tak pahunchta hai aur `5 + 5 = 10`, doori 0, paata hai, aur `0 5 5` print karta hai. Fix hai `l < r`. 2 barabar bore phir bhi milte hain, kyunki wo 2 alag positions par hain.

Chautha hai galat pointer chalana: kul bahut halka ho to `r--`. Isse kul aur halka ho jaata hai. Scan `T` se door chalta hai, achhe bore hata deta hai, aur kamzor pair print karta hai. Niyam zor se bolo: **bahut halka, to halka sira upar; bahut bhaari, to bhaari sira neeche.**

> **Note:** Jab kul theek `T` ke barabar ho, hum ruk sakte hain: doori 0 ko koi nahi hara sakta, aur scan exact pairs ko left bore ke kram me milta hai, to pehle wale ka pehla bora sabse halka hai. Hamara code jaldi nahi rukta; wo `r` chalata hai aur aage badhta hai, aur tuple comparison pehla exact pair rakhta hai. Dono sahi hain.

**C++: 3 hisson wale comparison ke saath 2 pointers.**

```cpp
long long bd = 4000000000LL, bs = 0, bx = 0, by = 0;
int l = 0, r = n - 1;
while (l < r) {
    long long s = a[l] + a[r];
    long long d = llabs(s - t);
    if (d < bd || (d == bd && (s < bs || (s == bs && a[l] < bx)))) {
        bd = d; bs = s; bx = a[l]; by = a[r];
    }
    if (s < t) l++;
    else r--;
}
cout << bd << " " << bx << " " << by << "\n";
```

`bd` 4 · 10^9 se shuru hota hai, kisi bhi asli doori se zyada, to pehla pair hamesha best banta hai. `llabs` `long long` ki absolute value hai; C++ me `long long` par plain `abs` bhi chalta hai, par `llabs` saaf batata hai ki matlab kya hai.

**Java: wahi `long` ke saath.**

```java
long bd = 4000000000L, bs = 0, bx = 0, by = 0;
int l = 0, r = n - 1;
while (l < r) {
    long s = a[l] + a[r];
    long d = Math.abs(s - t);
    if (d < bd || (d == bd && (s < bs || (s == bs && a[l] < bx)))) {
        bd = d; bs = s; bx = a[l]; by = a[r];
    }
    if (s < t) l++;
    else r--;
}
System.out.println(bd + " " + bx + " " + by);
```

`4000000000L` par `L` zaroori hai: iske bina Java number ko `int` padhta hai aur compile karne se mana karta hai, kyunki wo 2^31 − 1 se upar hai.

## Code likho

Idea chhota hai; marks details me jaate hain. Pehle sanity checks:

- Kya kul aur doori 64-bit hain?
- Kya best har asli doori se upar, ya pehle pair par, shuru hota hai?
- Kya comparison (doori, phir kul, phir halka wajan) hai, har ek `<` ke saath?
- Kya loop `l < r` hai, taaki 1 bora kabhi do baar use na ho?
- Kya `T` se neeche ka kul `l` chalata hai, aur `T` ya usse upar ka kul `r`?
- Kya halka wajan pehle print karte ho? Sorted list me `w[l] ≤ w[r]`, to `bx` halka hai.

[[code-tabs]]

Saare 5 programs wahi scan chalate hain. C++, Java aur C 64-bit integers use karte hain. C doori library call ki jagah `s >= t ? s - t : t - s` se nikaalta hai. JavaScript numbers har kul ko exact rakhte hain, kyunki sabse bada lagbhag 2 · 10^9 hai, 2^53 se bahut neeche. Java `In` reader se padhta hai, jo 2 · 10^5 numbers ke liye `Scanner` se kaafi tez hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalate hain aur 2 ungliyon ko 17 ki taraf sikudte dekhte hain.

[[visual:mandi-scale-dry-run]]

Pehla kul, 22, bahut bhaari hai, to 20 jaata hai. 16 bahut halka hai aur best banta hai, to 2 jaata hai. 19 aur 16 aur 19 aate hain; doosra 16 tie karta hai par jeet ta nahi, kyunki uska halka bora 5 hai, 2 nahi. Output `1 2 14` hai.

**Time complexity:** O(n). Input pehle se sorted hai, to koi sort nahi. Har kadam `l` ya `r` ko 1 chalata hai, aur wo `n - 1` door se shuru hote hain, to zyada se zyada `n - 1` kadam. Input padhna bhi O(n) hai.

**Space complexity:** wajan ke liye O(n); scan khud O(1) use karta hai.

Dilchasp observations:

- **Har kadam 1 bora hamesha ke liye phenkta hai.** `T` se comparison saabit karta hai ki wo bora abhi check kiye pair se behtar nahi kar sakta.
- **Best pair check hota hai, scan ke bas "paas" nahi.** Upar ka saboot dikhata hai ki jeetne wala tuple kisi kadam par aata hai, tie samet.
- **Tie ke niyam ek tuple hain.** (doori, kul, halka wajan) likhna 3 niyamon ko kram me rakhta hai.
- **`l < r` hi "2 alag bore" ka niyam hai.** 2 positions par barabar wajan phir bhi allowed hain.
- **Input hamare liye sorted aaya.** Agar na hota, to pehle sort karte aur O(n log n) dete; jawab sirf wajan par nirbhar hai, unke order par nahi.

Humne kaise test kiya:

- Brute force ne, har pair aazmakar, har chhota test check kiya.
- Jin tests me har wajan even hai aur `T` odd, unme kul `T − d` aur `T + d` aksar tie hote hain; wo ulta tie niyam pakadte hain.
- Kuch hi alag wajan wale tests kai barabar kul banate hain, to halka-pehla-bora niyam faisla karta hai.
- Jin tests me beech ke bore ki 2 copies `T` banati, jabki koi asli pair 2 ke andar nahi aata, wo `l <= r` pakadte hain.
- `T = 1` aur `T = 2 · 10^9` wale tests jawab ko 2 sabse halke ya 2 sabse bhaari bore tak dhakelte hain.
- Random tests sirf-padosi shortcut aur ulte pointer moves pakadte hain.

Aam galtiyan:

- Sirf padosi check karna.
- Tie ka niyam ulta karna, ya 2 niyam galat kram me lagana.
- `l <= r` tak loop chalana.
- Kul bahut halka hone par `r` chalana.
- 32-bit doori: `|1 + 1 − 2 · 10^9|` `int` ki limit ke paas hai, aur ek galat cast use ghuma deta hai.
- Best doori ko 10^9 jaise chhote number se shuru karna, jise asli doori paar kar sakti hai.

Is chapter ki related problems: `budget-pair-count-sorted` (wahi 2 ungliyan, budget ke andar pairs ginna), `smallest-gap-two-lists` (2 sorted lists par 2 pointers, sabse paas ki values), aur `three-shops-closest-prices` (3 lists, sabse chhote ko chalate raho).

Interview follow-ups:

- **Agar kaante par 3 bore jaayein?** Pehla bora fix karo, phir uske baad wale bore par yahi scan chalao: kul O(n^2), O(n^3) se phir bhi bahut behtar.
- **Agar list sorted na ho?** Pehle sort karo: O(n log n). Jawab wajan ke baare me hai, to order maayne nahi rakhta.
- **Agar `T` se zyada na hone wala sabse paas ka kul chahiye?** Wahi scan, par sirf `≤ T` wale kul best ban sakte hain.
- **Kya binary search scan ki jagah le sakta hai?** Har `l` ke liye wo partner binary search karo jo kul ko `T` ke sabse paas laata hai, aur uske 2 padosi check karo: O(n log n). 2-pointer scan ye O(n) me karta hai.
- **Exact match par rukna tie niyam kyun nahi todta?** Exact pairs apne left bore ke kram me milte hain, to pehle wale ka pehla bora sabse halka hai.

**Revision card:** `l = 0`, `r = n - 1`; jab tak `l < r`: `s = w[l] + w[r]`; sabse chhota (`|s − T|`, `s`, `w[l]`) rakho; agar `s < T` to `l++` nahi to `r--`. O(n), 64-bit.

**2 siron se, bahut halka halke sire ko chalata hai aur bahut bhaari bhaari sire ko; har kadam ek aisa bora phenkta hai jo jeet nahi sakta, to 1 pass jawab dekh leta hai, tie samet.**

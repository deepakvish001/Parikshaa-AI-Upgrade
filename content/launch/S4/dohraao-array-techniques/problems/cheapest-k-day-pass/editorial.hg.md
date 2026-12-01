## Samasya

**`n` raaton ke rates `c[1..n]` diye hain (har ek 0 ya usse zyada), aur ek length `k`. `k` lagaatar raaton ka sabse chhota total nikalo, aur wo raat jis par ye stay shuru hota hai. Tie par sabse pehli shuruaati raat print karo.**

```
Input:
8 3
6 4 5 2 3 1 4 5

Output:
6 4
```

3 raaton ke 6 stay hain: raat 1, 2, 3, 4, 5 ya 6 ko aana. Unka kharcha 15, 11, 10, 6, 8 aur 10 hai. Sabse sasta raat 4 se 6 hai: `2 + 3 + 1 = 6`. To hum rakam 6 aur aane ki raat 4 print karte hain.

Ye ek checkpoint problem hai. Statement nahi batata ki kaunsa tool lagana hai. Kaam ka ek hissa yahi hai ki shabdon ko dekh kar pattern pehchaano, jaise contest ya interview me karna padega.

## Samasya samjho

Turant code par mat koodo. Pehle pakka karo ki "stay" kya hai, aur kitne hain.

Stay matlab **theek `k` lagaatar raatein**. Agar parivaar raat `s` ko aata hai, to `s, s + 1, ..., s + k - 1` rukta hai. Aakhri raat `s + k - 1` maujood honi chahiye, to `s + k - 1 ≤ n`, yaani `s ≤ n - k + 1`. To aane ki raatein **`1, 2, ..., n - k + 1`** hain, aur **`n - k + 1` stay** hain. `n = 8` aur `k = 3` par ye 6 hai, jaise example me.

Count ko 2 chhote cases par check karo, kyunki off-by-one galtiyan yahin paida hoti hain. `k = n` par theek 1 stay hai, poori list: `n - n + 1 = 1`. `k = 1` par `n` stay hain, har raat ka 1. Formula ke dono sire sahi baithte hain.

Ab wo details jo output tay karti hain:

- **Rates 0 ya zyada hain.** Free raat (rate 0) allowed hai. To jawab 0 ho sakta hai, aur kabhi negative nahi.
- **Hume sabse chhota total chahiye,** sabse bada nahi. Comparison poora palat jaata hai: `>` ki jagah `<`.
- **Tie par sabse pehli aane ki raat.** Agar 2 stay ka kharcha same sabse kam hai, to jo pehle shuru hota hai wo jeetta hai.
- **Raatein 1 se gini jaati hain.** Jo aane ki raat print karte hain wo 1-based hai, chahe code ke andar array 0-based ho.
- **Hum 2 numbers print karte hain:** rakam, phir aane ki raat.

Hal ka dhaancha, hal jaanne se pehle:

```
read c -> for every arrival s: cost of nights s..s+k-1 -> keep the smallest (earliest on ties) -> print cost and s
```

> **Note:** Timed round me statement ek baar sirf **shape words** dhoondhne ke liye padho: "in a row", "fixed length", "at most", "every prefix", "pair of indices". Har ek is module ke kisi tool ki taraf ishaara karta hai. Yahan shape words hain "theek `k` lagaatar raatein".

### Input ke baare me sawaal

- Kitni raatein? **1 se 2 · 10^5 tak.**
- Stay kitna lamba? **1 se `n` tak.** `k = n` allowed hai, aur tab theek 1 stay hai.
- Rate kitna bada? **0 se 10^9 tak.** Koi negative rate nahi.
- Total kitna bada ho sakta hai? **`k · 10^9 = 2 · 10^14` tak.** Iske liye 64-bit type chahiye: C++ me `long long`, Java me `long`. 10^9 ki 3 raatein bhi 3 · 10^9 banti hain, jo `int` (lagbhag 2.1 · 10^9) se zyada hai.

### Output ke baare me sawaal

- Kya jawab hamesha hai? **Haan.** Kyunki `k ≤ n`, kam se kam 1 stay hai.
- Kya jawab 0 ho sakta hai? **Haan,** jab `k` free raatein lagaatar aayein.
- Kya kai output sahi ho sakte hain? **Nahi.** Tie ka niyam aane ki raat fix kar deta hai.

Har chhota jawab code badalta hai: 64-bit type, loop ki seemaayein, comparison operator, aur 1-based output.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch cases haath se nikaalte hain.

**Example 1:** `n = 8, k = 3`, rates `6 4 5 2 3 1 4 5` → `6 4`.

**Kyun ye example?** Sabse accha stay beech me hai, aur daayen badhte hue ab tak ka best 3 baar sudharta hai (15, phir 11, phir 10, phir 6). Isliye "sabse chhota rakho" wala logic kaam karte dekhne ke liye ye accha example hai.

**Example 2:** `n = 5, k = 2`, rates `3 0 3 0 3` → `3 1`.

**Kyun ye example?** Har stay ka kharcha theek 3 hai. Saare 4 stay tie hain, aur niyam kehta hai sabse pehla jeetega. Jo program `<` ki jagah `<=` use karta hai, wo har baad wale tie ko aage aane deta hai aur `3 4` print karta hai.

**Example 3:** `n = 4, k = 3`, rates `1000000000 1000000000 1000000000 999999999` → `2999999999 2`.

**Kyun ye example?** Dono totals 3 · 10^9 ke kareeb hain, 32-bit `int` ke bahar. Aur sasta stay aakhri wala hai, jo raat `n` par khatam hota hai. Jo loop 1 kadam pehle ruk jaata hai, wo use kabhi nahi dekhta.

Example 1 par index 0 se shuru karke har stay haath se jodte hain:

- `s = 1`: raat 1 se 3, `6 + 4 + 5 = 15`.
- `s = 2`: raat 2 se 4, `4 + 5 + 2 = 11`.
- `s = 3`: raat 3 se 5, `5 + 2 + 3 = 10`.
- `s = 4`: raat 4 se 6, `2 + 3 + 1 = 6`.
- `s = 5`: raat 5 se 7, `3 + 1 + 4 = 8`.
- `s = 6`: raat 6 se 8, `1 + 4 + 5 = 10`.

Sabse chhota 6 hai, `s = 4` par. Shabdon me yahi brute force hai: har aane ki raat aazmao, `k` rates jodo, best rakho.

Ab pehchaan ka kadam. Statement ke kaunse shabd kis tool ki taraf ishaara karte hain?

- **"theek `k` lagaatar raatein"**: **fixed length** ka ek lagaatar block. Ye **fixed sliding window** hai, ya **prefix sums** ke saath range sum. Dono har block ka total O(1) me dete hain.
- **"sabse chhota total"**: hum totals compare karte hain, to har block ka total chahiye, phir ek running minimum.
- **"rates 0 ya zyada"**: yahan ye tool nahi badalta, par batata hai ki jawab kabhi negative nahi, aur 0 mumkin hai.
- **Nahi** "at most `k`" ya "at least `S`": length nahi badalti, to 2 hilte siron wali variable window ki zaroorat nahi.

Observations:

- **`n - k + 1` stay hain,** aur sab dekhne padenge, kyunki sabse sasta kahin bhi ho sakta hai.
- **2 padosi stay `k - 1` raatein share karte hain.** Raat 1 se 3 aur 2 se 4 me raat 2 aur 3 common hain. Unhe dobara jodna bekaar kaam hai.
- **Aane ki raat 1 daayen khiskaane par theek 2 rates badalte hain:** ek raat daayen sire par judti hai, ek raat baayen sire se hatti hai.

### Brute force

Seedha tareeka har stay ko shuru se jodta hai.

```
best = cost of nights 1..k, start = 1
for s = 2 to n - k + 1:
    total = 0
    for j = s to s + k - 1:
        total = total + c[j]
    if total < best: best = total, start = s
print best, start
```

Ye saaf sahi hai: har stay check karta hai, aur `<` use karta hai, to same kharche wala baad ka stay pehle wale ko nahi hataata.

Kitna dheema hai? `n - k + 1` stay, har ek me `k` jod: `(n - k + 1) · k` jod. `k = 1` par ye `n` hai, aur `k = n` par bhi `n`. Sabse bura beech me hai, `k = n / 2` ke paas, jahan ye lagbhag `n^2 / 4` hai. `n = 2 · 10^5` par ye **10^10 jod** hain. C++ ko bhi iske liye kai second chahiye, aur limit 1 second hai. Hamare tests theek yahi case use karte hain, to brute force wahan sach me time out hota hai. Chhote tests par ye accha checker hai, aur yahi hamara `brute.py` hai.

> **Note:** Jab cost `(n - k + 1) · k` jaisa guna ho, to sirf `k = 1` aur `k = n` test mat karo. Guna beech me sabse bada hota hai. Jo dheema hal dono siron par theek dikhta hai, wo `k = n / 2` par bhi time out ho sakta hai.

### Optimal

Bekaar kaam ye hai ki hum same raatein baar baar jodte hain. Observation use karo: stay `s` se stay `s + 1` par jaate hue raat `s` hatti hai aur raat `s + k` judti hai. To:

```
cost(s + 1) = cost(s) - c[s] + c[s + k]
```

Yahi **sliding window** hai: 1 running total, har kadam par 1 jod aur 1 ghataav se update. 0-based code me, jab naya daayan sira index `i` (raat `i + 1`) hai, to jaane wali raat index `i - k` (raat `i - k + 1`) hai, aur nayi aane ki raat `s = i - k + 2` hai.

Indices ko ek jaane hue case par check karte hain. Example 1 me pehli window indices 0 se 2 hai. Agla daayan sira `i = 3` hai. Ye index `3 - 3 = 0` (rate 6) hataata hai aur index 3 (rate 2) jodta hai: `15 - 6 + 2 = 11`. Nayi aane ki raat `3 - 3 + 2 = 2` hai. Sahi: raat 2 se 4 ka kharcha 11.

Ab Example 1 par poori chaal, index 0 se:

- Pehli window, indices 0 se 2: `6 + 4 + 5 = 15`. Best 15, start 1.
- `i = 3`: andar 2, bahar 6. Total `15 + 2 - 6 = 11`, `s = 2`. Chhota, to best 11, start 2.
- `i = 4`: andar 3, bahar 4. Total `11 + 3 - 4 = 10`, `s = 3`. Chhota, to best 10, start 3.
- `i = 5`: andar 1, bahar 5. Total `10 + 1 - 5 = 6`, `s = 4`. Chhota, to best 6, start 4.
- `i = 6`: andar 4, bahar 2. Total `6 + 4 - 2 = 8`, `s = 5`. Chhota nahi.
- `i = 7`: andar 5, bahar 3. Total `8 + 5 - 3 = 10`, `s = 6`. Chhota nahi.

Hum `6 4` print karte hain. Totals 15, 11, 10, 6, 8, 10 haath wali ginti se milte hain, jo ek accha self-check hai.

Example 2 tie ka niyam dikhata hai. Pehli window `3 + 0 = 3` best banti hai. Baad ki har window ka total bhi 3 hai. Koi **chhota** nahi, sirf barabar, to koi use nahi hataata. Hum `3 1` print karte hain.

**Ye sahi kyun hai?** Daayen sire `i` ko process karne ke baad, `total` theek indices `i - k + 1` se `i` tak ka jod hai, kyunki har kadam naya daayan index jodta hai aur jo index baayen se gir gaya use hataata hai. Loop `i` ko `k` se `n - 1` tak chalata hai, to daayan sira aakhri raat tak pahunchta hai aur 1 se `n - k + 1` tak har aane ki raat ek baar dikhti hai. `best` hamesha ab tak ka sabse chhota total rakhta hai, aur kyunki ye sirf strictly chhote total par badalta hai, `start` us total wali sabse pehli aane ki raat hai.

Prefix-sum wala tareeka bhi utna hi accha hai. `pre[0] = 0` aur `pre[i] = pre[i - 1] + c[i]` ke saath, stay `s` ka kharcha `pre[s + k - 1] - pre[s - 1]` hai. Ye `n + 1` numbers ka ek extra array leta hai. Sliding window ko sirf running total chahiye. Dono O(n) hain. Review chapter me ye dekhna faayde ka hai ki **fixed window aur prefix-sum range ek hi idea ke 2 pehlu hain**: window chalte hue jod update karti hai, prefix array har jod store karta hai taaki koi bhi range 1 ghataav ho.

Ab lalchaane wale galat raaste.

Pehla hai `int` total. Code sahi dikhta hai, aur Example 1 aur 2 paas karta hai. **Lekin ye galat jawab deta hai!** Example 3 me `10^9 + 10^9 + 10^9` 2^31 - 1 se aage nikal jaata hai, aur Java me `int` ghoom kar negative ho jaata hai. Negative "kharcha" bahut sasta dikhta hai, to program kachra print karta hai. Seekh: type chunne se pehle sabse bada total andaaza lagao. Yahan ye `k · 10^9` hai, to 64 bits.

Doosra galat raasta loop ki seema hai. `for i in range(k, n - 1)` jaisa loop 1 kadam pehle ruk jaata hai aur raat `n` par khatam hone wali window kabhi nahi banata. Example 3 me wahi window akeli sabse sasti hai, to program `3000000000 1` print karta hai. Seema check karne ke liye poochho: "Kya aakhri daayan sira index `n - 1` hai?" Hona chahiye.

> **Note:** `n` items me length `k` ki window ke liye daayan sira index `k - 1` se `n - 1` tak chalta hai, aur baayan sira 0 se `n - k` tak. `k = n` ke saath zor se bolo: theek 1 window. Agar tumhara loop 0 ya 2 deta hai, to seema 1 se galat hai.

Teesra galat raasta `<` ki jagah `<=` hai. Dono sabse kam rakam dhoondhte hain, par `<=` baad wale tie ko aage aane deta hai. Example 2 par ye `3 1` ki jagah `3 4` print karta hai. Jab problem me tie ka niyam ho, to comparison operator jawab ka hissa hai.

Ulti disha me ek aur jaal hai: `best` ko 0 se shuru karna, jaisa kuch log sums ke liye karte hain. Kyunki har rate 0 ya zyada hai, koi window 0 se chhoti nahi, to `best` kabhi nahi badalta aur program lagbhag har baar `0 1` print karta hai. Minimum ko asli value se shuru hona chahiye, jaise pehli window, ya har mumkin total se badi value se.

**C++: `long long` ke saath sliding window.**

```cpp
long long total = 0;
for (int i = 0; i < k; i++) total += c[i];
long long best = total;
int start = 1;
for (int i = k; i < n; i++) {
    total += c[i] - c[i - k];
    int s = i - k + 2;
    if (total < best) { best = total; start = s; }
}
cout << best << " " << start << "\n";
```

Array `c` 0-based hai, to daayan sira `i` raat `i + 1` hai, aur `c[i - k]` jaane wali raat hai. Pehli window `c[0]` se `c[k - 1]` use karti hai.

**Java: wahi `long` ke saath.**

```java
long total = 0;
for (int i = 0; i < k; i++) total += c[i];
long best = total;
int start = 1;
for (int i = k; i < n; i++) {
    total += c[i] - c[i - k];
    int s = i - k + 2;
    if (total < best) { best = total; start = s; }
}
System.out.println(best + " " + start);
```

Rates ko `long[]` me rakho aur `in.nextLong()` se padho, taaki `c[i] - c[i - k]` aur running total 64 bits me bane.

## Code likho

Ye chapter ka blank-file problem hai: starter me sirf khaali `main` hai. To input padhna, logic aur print karna sab tum khud likhte ho. Pehle sanity checks:

- Kya total 64-bit hai?
- Kya pehli window indices 0 se `k - 1` dhakti hai?
- Kya slide loop daayen sire `n - 1` tak pahunchta hai?
- Kya `best` pehli window se shuru hota hai, 0 se nahi?
- Kya comparison `<` hai, taaki tie par sabse pehli aane ki raat rahe?
- Kya print hui aane ki raat 1-based hai, daayen sire `i` ke liye `i - k + 2`?

[[code-tabs]]

Saare 5 programs pehli window jodte hain, phir 1 jod aur 1 ghataav ke saath har baar 1 raat slide karte hain, aur best ko sirf strictly chhote total par badalte hain. C++, Java aur C 64-bit integers use karte hain. JavaScript numbers 2^53 tak exact hain, lagbhag 9 · 10^15, to 2 · 10^14 ke totals safe hain. Java input ko ek chhote `BufferedReader` reader se padhta hai, kyunki `Scanner` se 2 · 10^5 numbers dheeme padhenge.

## Jaancho aur seekho

Example 1 par code chalaate hain aur window ko slide hote dekhte hain.

[[visual:stay-dry-run]]

Pehla stay 15 ka hai. Har slide 1 raat jodta hai aur 1 hataata hai: 11, 10, 6, 8, 10. Best 3 baar badalta hai aur 6 par rukta hai, raat 4 ko aakar.

**Time complexity:** O(n). Pehli window `k` jod hai, aur `n - k` slides me har ek 2 operations. `n = 2 · 10^5` par ye lagbhag 4 · 10^5 kadam hain, jabki `k = n / 2` par brute force ke 10^10.

**Space complexity:** rates ke liye O(n). Window ko khud sirf O(1) extra chahiye: running total, best aur start.

Dilchasp observations:

- **Fixed `k` ke saath "k in a row" matlab fixed window.** Har kadam 1 item judta hai aur 1 item hatta hai.
- **Fixed window aur prefix-sum range same totals dete hain.** Sirf aage badhna ho to window chuno; kai alag-alag ranges chahiye to prefix sums.
- **Brute force beech me sabse dheema hai.** `(n - k + 1) · k` `k = n / 2` ke paas sabse bada hai, to tests ko wahin dabaana chahiye.
- **Tie ka niyam operator me rehta hai.** `<` pehla rakhta hai, `<=` aakhri.
- **`k = n` seema ka test hai.** Theek 1 window honi chahiye.

Humne kaise test kiya:

- Brute force, jo har stay jodta hai, ne har chhota test check kiya.
- Jin tests me sirf aakhri window sabse sasti hai, aur `k = n` wale tests, 1 kadam pehle rukne wale loop ko pakadte hain.
- Jin tests me saare rates 0 hain, ya ek chhota block dohraata hai, unme kai ties hain aur ye `<=` ko pakadte hain.
- 10^9 ke kareeb rates aur `k ≥ 3` wale tests 32-bit total ko pakadte hain.
- `n = 2 · 10^5` aur `k` lagbhag `n / 2` wale tests brute force se lagbhag 10^10 jod karwaate hain.

Aam galtiyan:

- Total ko `int` me rakhna.
- Daayan sira `n - 1` tak pahunchne se pehle slide rok dena.
- `<=` use karke tie par sabse aakhri aane ki raat print karna.
- Non-negative totals ka minimum dhoondhte hue `best` ko 0 se shuru karna.
- 0-based aane ki raat print karna.
- Slide karte hue galat raat ghataana: `c[i - k]` ki jagah `c[i - k + 1]`, jo aisi raat hataata hai jo abhi window ke andar hai.

Is chapter ke related problems: `balanced-attendance-prefix` (prefixes par running count, prefix-sum idea ka doosra hissa), `longest-mountain-stretch` (aisa scan jisme block ki length fixed nahi), aur `farthest-cheaper-earlier-day` (dino ke jode, prefix minimums se hal).

Interview follow-ups:

- **Agar `k` har sawaal me badle to?** Prefix sums ek baar banao. Har `k` ki windows scan karne me O(n) lagta hai, aur koi ek window O(1) hai.
- **Agar stay kam se kam `k` ki koi bhi length ho sakta hai to?** Non-negative rates ke saath lamba karna kabhi faayda nahi deta, to jawab theek `k` wala hi hai. Negative rates ke saath ye badalta hai: prefix sums ka running minimum rakho.
- **Agar sabse sasta stay chahiye jiska total kam se kam `T` ho, kisi bhi length ka?** Length ab fixed nahi, to badhne aur sikudne wali variable window chahiye.
- **Agar rates ek-ek karke stream ki tarah aayein to?** Aakhri `k` rates size `k` ke ek circular buffer me rakho; window ka logic nahi badalta.
- **Agar raatein ek circle banaayein to?** Window ko ghoomne do: index `i % n` use karo, ya list ko apne aap se jod do.

**Revision card:** pehli window = `c[0] + ... + c[k - 1]`; `k` se `n - 1` tak `i` ke liye `total += c[i] - c[i - k]` se slide; aane ki raat = `i - k + 2`; best pehli window se shuru; sirf `<` par badlo; O(n), 64-bit.

**Jab statement kahe "theek `k` in a row", to slide karti window socho: 1 item andar, 1 item bahar, aur seemaayein `k = 1` aur `k = n` se check karo.**

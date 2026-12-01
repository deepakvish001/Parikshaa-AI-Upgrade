## Samasya

**`n` ghar `h[i]` oonchai ke saath ek line me khade hain. Gharon ka run `l..r` `(tallest house in the run) × (number of houses)` ka padta hai. Sabse lambe run ki lambai print karo jiska kharcha zyada se zyada `B` ho, aur uski 1-based shuruaat (barabari me sabse left), ya `0 0` agar koi ghar budget me na aaye.**

```text
Input              Output
7 12               3 2
6 2 3 1 4 2 1
```

4 gharon ke saare runs 16 ya zyada ke hain. Run `2 3 1`, ghar 2 se 4, `3 × 3 = 9` ka hai. 3 gharon ke teen aur runs bhi budget me aate hain (unka kharcha 12 hai), par ghar 2 sabse left shuruaat hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Ye chhupe topic wali ladder problem hai. Clue "padosiyon ka sabse lamba run, aise niyam ke saath jo run badhne par mushkil hota jaata hai" **two pointers** ki taraf ishaara karta hai (ek sliding window jo phail bhi sakti hai aur sikud bhi). Doosra clue, "run ka sabse ooncha", ko **chalti window ka maximum** chahiye, jo monotonic deque hai. Do S5 auzaar, saath me kaam karte hue.

Chalo statement ko uske **key hisson** me todte hain:

- Run **padosi** gharon ka ek block `l..r` hai.
- Uska kharcha block ki **maximum** oonchai guna block ki **lambai** hai.
- Hume zyada se zyada `B` kharche wala **sabse lamba** block chahiye.
- Barabari: **sabse left** shuruaat.
- Koi block fit nahi: `0 0` print karo. Ye theek tab hota hai jab har ghar akela hi `B` se mehnga ho.
- `200000` tak ghar, `10^9` tak oonchaiyan, `10^18` tak `B`.

Kisi bhi logic se pehle, us function ka shape likhte hain jo hum bharenge:

```cpp
pair<int, int> longestRun(const vector<long long>& h, long long budget);  // {length, 1-based start}
```

### Input ke baare me sawaal

- Kya ek ghar `B` se mehnga ho sakta hai? **Haan.** Tab koi run us ghar ko nahi rakh sakta.
- Kya `B` bahut bada ho sakta hai? **Haan**, `10^18` tak. Use 64-bit number ki tarah padho.
- Kya oonchaiyan sorted hain? **Nahi.** Wo gali ke kram me hain.

### Output ke baare me sawaal

- Do numbers? **Haan**: lambai aur shuruaat.
- Kya shuruaat 1-based hai? **Haan.** Ghar 1 pehla ghar hai.
- Agar kuch fit na ho? **`0 0`.**
- Barabari? **Sabse left shuruaat.** Isme ek character se galti aasaan hai, `>` ke against `>=`.

### Speed ke baare me sawaal

- Kitne runs hain? Lagbhag `n^2 / 2`, `n = 200000` par `2 · 10^10`. Har ek check karne ke liye **bahut zyada**.
- Kya ek pass kaafi hai? **Haan**, agar shuruaat sirf aage badhe. Ye two-pointer property hai, aur hum neeche ise prove karenge.
- Kya kharcha overflow ho sakta hai? **Haan.** `10^9 × 200000 = 2 · 10^14` 32 bits me nahi aata.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
B = 12, h = 6 2 3 1 4 2 1   ->  3 2
```

**Kyun ye example?** Ye pehla sample hai. Bilkul shuru ka ooncha ghar 6 har us run ko mehnga banata hai jisme wo ho, to shuruaat ko uske paar jaana padta hai. Baad me 4 ki wajah se 4 gharon ke saare runs mehnge ho jaate hain. Lambai 3 ke kai runs barabar hain, jo sabse-left niyam test karta hai.

```text
B = 6, h = 1 1 7 2 2 9 1 1   ->  2 1
```

**Kyun ye example?** Ye doosra sample hai. Ghar 7 aur 9 akele hi `B` se mehnge hain, to wo gali ko teen hisson me baant dete hain. Har hisse me 2 ghar hain aur fit hote hain, to teeno barabar hain, aur jawab sabse left, ghar 1 hai. Jo code aakhri barabari rakhta hai wo `2 7` print karta hai.

```text
B = 9, h = 9 1 1 1 1 1   ->  5 2
```

**Kyun ye example?** Ooncha ghar run se nikalne ke baad, run phir neeche gharon se naapa jaata hai: 1 oonchai ke paanch ghar 5 ke padte hain. Jo code "ab tak ka sabse ooncha ghar" yaad rakhta hai aur use kabhi kam nahi karta, wo run ko ab bhi 9 se naapta hai aur sirf 1 ghar paata hai. Window maximum ko **neeche** bhi jaana chahiye.

### Kaunsa auzaar, aur kyun

Do baatein ise two-pointer problem banati hain. Pehli, agar ek run budget me aata hai, to uske **andar** ka har run bhi aata hai: uska sabse ooncha ghar zyada ooncha nahi, aur wo chhota hai. Doosri, iske nateeje me, jab right sira right jaata hai, to uske liye sabse acchi shuruaat sirf ruk sakti hai ya right ja sakti hai. To ek left pointer aur ek right pointer, dono sirf aage badhte hue, har zaroori cheez dekh lete hain. Us window ke andar hume **maximum** chahiye, aur window ka left sira khisakta hai, to saada chalta maximum kaafi nahi. **Monotonic deque** sliding window ka maximum amortized O(1) me deta hai, aur yahan window badalti chaudai ke saath khisakti hai, jise deque usi tarah sambhaalta hai. Dono auzaar S5 ke hain; saath me ye O(n) dete hain.

### Brute force

Har shuruaat aazmao, aur usse right chalo:

```text
best = (0, 0)
for l in 1 .. n:
    mx = 0
    for r in l .. n:
        mx = max(mx, h[r])
        if mx * (r - l + 1) > B: break
        if r - l + 1 > best length: best = (r - l + 1, l)
```

Ye sahi hai: har shuruaat ke liye `r` ke right jaane par kharche sirf badhte hain, to ek baar run mehnga ho gaya, to usi shuruaat se har lamba run bhi mehnga hai. Hamara `brute.py` aur bhi saada hai: wo har pair `l, r` aazmata hai. Par jab `B` bada ho, to kabhi kuch nahi tootta, aur har shuruaat end tak chalti hai: `n = 200000` par lagbhag `2 · 10^10` steps. Iska hamara C++ version aise test par lagbhag 20 second leta hai.

### Optimal

**Step 1: acche run ke andar ke chhote runs acche hain.** Ek run `l..r` lo jiska kharcha zyada se zyada `B` hai. Kisi bhi `l ≤ l2 ≤ r2 ≤ r` ke liye, `l2..r2` ka sabse ooncha ghar `l..r` ke sabse oonche se zyada nahi, aur lambai zyada se zyada `r - l + 1` hai. Dono factors positive hain, to `l2..r2` ka kharcha `l..r` ke kharche se zyada nahi, yaani zyada se zyada `B`.

**Step 2: sabse acchi shuruaat kabhi left nahi jaati.** Har end `r` ke liye `L(r)` wo sabse chhoti shuruaat maano jisse `L(r)..r` fit ho (ya `r + 1` agar ghar `r` akela bhi fit na ho). Daava: `L(r + 1) ≥ L(r)`. Maan lo aisa nahi: `L(r + 1) < L(r)`, to run `L(r + 1)..r + 1` fit hai. Step 1 se, uske andar ka chhota run `L(r + 1)..r` bhi fit hai. Par wo run `L(r)` se pehle shuru hota hai, jo `r` ke liye sabse chhoti shuruaat ke roop me `L(r)` ke chunaav ke khilaaf hai. To shuruaat kabhi left nahi jaati.

**Step 3: two pointers.** `l` rakho aur `r` ko left se right chalao. Ghar `r` jodne ke baad, jab tak run `l..r` `B` se mehnga hai, `l` ko right khiskao. Jab loop rukta hai, `l` theek `L(r)` hai, kyunki usse pehle ki har shuruaat kisi pehle ke end ke liye mehngi ho chuki thi, aur Step 1 se mehngi hi rehti hai. `r` par khatam hone wala sabse accha run `l..r` hai. Inme se sabse lamba rakho.

**Step 4: `l..r` ka sabse ooncha ghar, jaldi.** Kharche ko `max(h[l..r])` chahiye, aur dono sire khisakte hain. Hum indexes ka ek deque `dq` aise rakhte hain ki:

- `dq` ke indexes `l..r` ke andar hain aur front se back badhte hain;
- unki oonchaiyan front se back **girti** hain.

To front run ka sabse ooncha ghar hai. Jab ghar `r` aata hai, back par har wo index jiski oonchai `≤ h[r]` hai, kabhi phir maximum nahi ban sakta (ghar `r` kam se kam utna ooncha hai aur window me zyada der rehta hai), to hum unhe pop karke `r` push karte hain. Jab `l` front index ke paar jaata hai, front nikal jaata hai. Har index ek baar push aur ek baar pop hota hai, to saara deque kaam kul O(n) hai.

```text
l = 0; best = (0, 0)
for r in 0 .. n - 1:
    pop back while h[back] <= h[r]; push r
    while l <= r and h[front] * (r - l + 1) > B:
        if front == l: pop front
        l += 1
    if r - l + 1 > best length: best = (r - l + 1, l + 1)
```

**Step 5: barabari aur khaali case.** Hum jawab tabhi update karte hain jab run **strictly** lamba ho. Ek jaisi lambai ke runs apne end `r` ke kram me milte hain, aur barabar lambai ke liye chhota end matlab chhoti shuruaat. To pehla mila sabse lamba run sabse left wala hai. Agar koi ghar fit nahi hota, to lambai 0 aur shuruaat 0 rehti hai, jo theek `0 0` hai.

Andar ke loop me `l <= r` ka test tab maayne rakhta hai jab ghar `r` akela bahut ooncha ho. Tab `l` `r + 1` par jaata hai, window khaali hai, aur deque bhi khaali hai (uska aakhri index `r` front se nikal gaya). Loop ko wahin rukna chahiye aur khaali deque se `h[front]` nahi padhna chahiye.

### Pehle sample ka haath se run

`B = 12`, `h = 6 2 3 1 4 2 1` (code ke andar 0-based indexes, output me 1-based ghar).

```text
r = 0: dq = 0          cost 6 * 1 = 6     fits, best = (1, 1)
r = 1: dq = 0 1        cost 6 * 2 = 12    fits, best = (2, 1)
r = 2: dq = 0 2        cost 6 * 3 = 18 -> front 0 == l: drop, l = 1
                       cost 3 * 2 = 6     fits
r = 3: dq = 2 3        cost 3 * 3 = 9     fits, best = (3, 2)
r = 4: dq = 4          cost 4 * 4 = 16 -> l = 2; cost 4 * 3 = 12 fits
r = 5: dq = 4 5        cost 4 * 4 = 16 -> l = 3; cost 12 fits
r = 6: dq = 4 5 6      cost 4 * 4 = 16 -> l = 4; cost 12 fits
answer: 3 2
```

`r = 2` par oonchai 3 index 1 wale 2 ko bahar kar deti hai, kyunki 3 oonchai ke ghar ke left me 2 oonchai ka ghar phir kabhi sabse ooncha nahi ho sakta. `r = 4` par 4 sab kuch bahar kar deta hai. Best `(3, 2)` hi rehta hai, kyunki baad ke lambai 3 wale runs strictly lambe nahi hain.

### Doosre sample ka haath se run

`B = 6`, `h = 1 1 7 2 2 9 1 1`. Ye khaali window dikhata hai.

```text
r = 0: dq = 0        cost 1 * 1 = 1      best = (1, 1)
r = 1: dq = 0 1      cost 1 * 2 = 2      best = (2, 1)
r = 2: dq = 2        cost 7 * 3 = 21 -> l = 1: 7 * 2 = 14 -> l = 2: 7 * 1 = 7
                     front 2 == l: drop, l = 3   (empty window: l > r)
r = 3: dq = 3        cost 2 * 1 = 2
r = 4: dq = 4        cost 2 * 2 = 4      length 2, not longer
r = 5: dq = 5        cost 9 * 3 = 27 -> ... -> drop, l = 6 (empty again)
r = 6: dq = 6        cost 1 * 1 = 1
r = 7: dq = 6 7      cost 1 * 2 = 2      length 2, not longer
answer: 2 1
```

`r = 2` par shuruaat teen gharon par chalti hai: do 1s, aur phir khud 7, kyunki sirf 7 wala run bhi 7 ka hai. Deque ka front 7 hai (index 2), aur wo theek tab nikalta hai jab `l` index 2 ke paar jaata hai. Tab window khaali hai, aur `l <= r` ka test khaali deque ka front padhne se pehle andar ka loop rok deta hai. Baad ke lambai 2 wale do runs strictly lambe nahi, to `(2, 1)` rehta hai.

### Deque, akele step by step

Budget ke bina deque dekhna madad karta hai. Oonchaiyan `4 2 3 3 1` ke liye:

```text
push 0 (4):  dq = 0             front height 4
push 1 (2):  dq = 0 1           2 < 4, keep both
push 2 (3):  pop 1 (2 <= 3)     dq = 0 2
push 3 (3):  pop 2 (3 <= 3)     dq = 0 3
push 4 (1):  dq = 0 3 4         heights 4 3 1, falling
```

Index 1 (oonchai 2) tab hi nikal gaya jab uske baad ooncha ghar aaya: tab se, har window jo ghar 1 ko rakhti hai aur current end tak pahunchti hai, us oonche ghar ko bhi rakhti hai, to ghar 1 kabhi sabse ooncha nahi ho sakta. Deque ke chhota aur tez rehne ka poora kaaran yahi hai. Agar shuruaat ab index 0 ke paar jaaye, to front nikal jaata hai aur sabse ooncha turant 3 ban jaata hai, bina kisi khoj ke.

### Wrong turns

**Wrong turn 1: chalta maximum.** `mx = max(mx, h[r])` rakhna aur use kharche ki oonchai ki tarah use karna lubhaavna hai. Brute force ke liye ye sahi hai (jahan `l` tay hai), par two-pointer loop me left sira khisakta hai, aur sabse ooncha ghar window se nikal sakta hai. Tab `mx` hamesha ke liye bahut bada rehta hai. `B = 9` ke saath `9 1 1 1 1 1` par 9 turant nikal jaata hai, par `mx` 9 rehta hai, to code sirf lambai 1 ke runs paata hai aur `5 2` ki jagah `1 1` print karta hai.

**Wrong turn 2: `int` kharcha.** Java aur C++ me do `int` wala `h[front] * (r - l + 1)` `int` me hi compute hota hai. `10^6` ke paas oonchaiyan aur `50000` gharon ke runs `5 · 10^10` dete hain, jo ghoom jaata hai, aksar kisi chhote ya negative number me jo `B` se sasta dikhta hai. Tab code bahut mehnga run maan leta hai. Pehle ek factor ko `long` me cast karo.

**Wrong turn 3: barabari par `>=`.** `if (len >= bestLen)` likhna **aakhri** sabse lamba run rakhta hai. Doosra sample ise pakadta hai: ye `2 7` print karta hai.

**Wrong turn 4: window dobara shuru karna.** "Jab run bahut mehnga ho jaaye, ghar `r` se phir shuru karo." Ye beech ki acchi shuruaatein phenk deta hai. `B = 6` ke saath `3 1 1 1` lo. Run `3 1` 6 ka hai aur fit hai; agla 1 jodne se 9, to restart teesre ghar par koodta hai aur baad me `1 1` paata hai. Ye `2 1` print karta hai. Par run `1 1 1`, ghar 2 se 4, 3 ka hai aur lamba hai: jawab `3 2` hai. Acchi shuruaat oonche ghar ke theek baad wala ghar thi, aur sirf `l` ko ek-ek step khiskaane se wo milti hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya ghar `r` kharche ke check se pehle push hota hai? Haan, run `l..r` use rakhta hai.
- Kya back se chhoti **ya barabar** oonchaiyan pop hoti hain? Haan. Barabar oonchaiyan rakhna bhi sahi hai; unhe pop karna deque chhota rakhta hai.
- Kya front theek tab hatta hai jab wo `l` ke barabar ho aur `l` khiske? Haan.
- Kya kharcha 64 bits me nikalta hai? Haan.
- Kya andar ka loop khaali window par rukta hai (`l <= r`)? Haan.
- Kya update strict (`>`) hai? Haan, sabse left barabari ke liye.

Languages par kuch baatein:

- **C++**: indexes ke liye `deque<int>`, aur kharche ke liye `h[dq.front()] * (long long)(r - l + 1)`.
- **Java**: `head` aur `tail` ke saath `int[]` deque, aur lambai par `(long)`.
- **Python**: `collections.deque`; integers kabhi overflow nahi hote.
- **C**: deque ki tarah `int` array, kharche aur `B` ke liye `long long`.
- **JavaScript**: `B` `10^18` ho sakta hai, `2^53` se upar, to wo `BigInt` hai. Kharcha zyada se zyada `2 · 10^14` hai, jo saade number me exact hai, aur sirf compare ke liye `BigInt` banta hai.

[[code-tabs]]

Code monotonic deque chapter ka sliding window maximum hai, aise left sire ke saath jo tay chaudai ki jagah ek niyam se khisakta hai.

## Jaancho aur seekho

Chalo pehle sample par code dekhte hain: run mehnga hone par shuruaat ka right khisakna, ooncha ghar deque ke front se nikalna, aur sabse accha run badhna.

[[visual:whitewash-dry-run]]

### Time complexity kya hai?

`r` `n` baar khisakta hai. `l` kul zyada se zyada `n` baar khisakta hai, kyunki wo kabhi peeche nahi jaata. Har index deque me ek baar push aur zyada se zyada ek baar pop hota hai (back ya front se). Andar ke loop ka har check ya to `l` khiskaata hai ya loop khatam karta hai. To **time complexity** O(n) hai: `n = 200000` par kuch lakh steps, brute force ke `2 · 10^10` ke against.

### Space complexity kya hai?

Sabse bure case me deque ke liye O(n): girti oonchaiyon me koi index back se pop nahi hota, to sab ek saath deque me baith sakte hain. Badhti oonchaiyan ulta case hain: har naya ghar sab kuch pop karta hai, aur deque me kabhi ek se zyada index nahi hota.

### Andar ka `while` O(n^2) kyun nahi

`for` loop ke andar `while` loop quadratic lagta hai. Alag tarah gino: andar ke loop ka har pass `l` ko ek step right khiskaata hai, aur poore run me `l` zyada se zyada `n` steps khisak sakta hai. To saare andar ke passes milakar zyada se zyada `n` hain. Ye wahi amortized tark hai jo khud deque ke liye hai, aur har two-pointer tareeke ke liye: har step us pointer par daalo jo khisakta hai, aur har pointer zyada se zyada `n` baar khisakta hai.

### Code ko ek baar phir padho

Do `while` loops ke kaam alag hain. Pehla (deque ke back par) naya ghar aane par deque ka kram banaye rakhta hai. Doosra (shuruaat) run ko budget me rakhta hai. Ye deque ke alag siron ko chhoote hain, aur doosra front tabhi hatata hai jab front index **hi** `l` ho. Agar tum kharcha zyada hone par har baar front hata dete, to sabse ooncha ghar run ke andar rehte hue hi hat sakta tha.

Jawab `l + 1` use karta hai kyunki output 1-based hai. 0-based aur 1-based shuruaat milana sahi idea par galat jawab ke sabse aam kaaranon me se ek hai, to kuch bhi aur karne se pehle pehla sample print karke check karo.

### Dheema idea sach me dheema kyun hai

`B = 10^18` aur 1000 se neeche oonchaiyon ke saath har run fit hota hai, to brute force kabhi nahi tootta. Shuruaat 1 200000 ghar chalti hai, shuruaat 2 199999, aur aise hi: `n (n + 1) / 2 ≈ 2 · 10^10` steps, har ek me ek `max` aur ek guna. Hamare judge par C++ me ye lagbhag 20 second hai. Two pointers `r` ko 200000 baar chalate hain aur `l` bilkul nahi khisakta: poori gali ek run hai.

### Two pointers kab chalte hain, aur kab nahi

Two pointers mazboot auzaar hai, par use Step 1 wali property chahiye: **accha window sikudne par accha rehta hai**. Use karne se pehle ek sawaal se check karo: "agar main kisi bhi sire se ek ghar hata doon, to kya run bura ho sakta hai?" Yahan jawab nahi hai, kyunki sabse ooncha ghar sirf neecha ho sakta hai ya waisa hi rehta hai, aur lambai chhoti hoti hai.

Kharcha thoda badlo aur property toot sakti hai. Maan lo kiraya `(tallest house) × (length)` **minus** sabse oonche se chhote har ghar par 10 rupees ki chhoot ho. Ab chhota ghar hatane se ek chhoot hatti hai, aur chhota run **zyada** mehnga ho sakta hai. Shuruaat ko peeche jaana pad sakta hai, aur two pointers galat jawab denge. Aise case me tum kisi dheeme tareeke par laut-te ho, jaise jawab par binary search ya behtar structure ke saath har shuruaat check karna. Banane wali aadat: do loops likhne se pehle monotone property ko zor se bolo.

### Dilchasp observations

- Sirf window ki **shuruaat** monotone hai, jawab nahi. Ek ooncha ghar gali ko do me baant sakta hai, aur sabse accha run uske kisi bhi taraf ho sakta hai, jahan window ek pal pehle thi usse door.
- Agar har ghar ki oonchai same `x` ho, to jawab bas ghar 1 se `min(n, B / x)` ghar hai (ya `x > B` ho to `0 0`). Ye tumhare code ka tez test hai.
- Agar kharcha maximum guna lambai ki jagah oonchaiyon ka **jod** hota, to wahi two pointers deque ki jagah chalte jod ke saath chalte. Deque sirf isliye chahiye kyunki ghar nikalne par maximum ko "un-add" nahi kiya ja sakta.
- Lambai par binary search bhi chalta hai: "kya lambai `k` ka koi run fit hai?" `k` me monotone hai (Step 1), aur tay `k` ke liye window maximum O(n) me jawab deta hai. Ye O(n log n) hai, dheema par accha check.

### Kisi bhi jawab ke tez checks

- Jo run tum print karo wo sach me fit hona chahiye: uske liye `max × length` dobara nikalo.
- Kisi bhi sire par ek ghar lamba run fit nahi hona chahiye, ya maujood nahi hona chahiye; warna wo sabse lamba nahi tha.
- Barabar oonchaiyon ke liye jawab ghar 1 se `min(n, B / x)` hai.
- Agar koi ghar akela fit hai, to jawab ki lambai kam se kam 1 hai.
- Print hui shuruaat plus lambai minus 1 zyada se zyada `n` honi chahiye: run gali ke andar khatam hona chahiye.

### Hamare anti tests kaise bane hain

- **Bahut bada budget**: 200000 neeche gharon ke saath `B = 10^18`. Har run fit hai, to brute force me har shuruaat end tak chalti hai: TLE.
- **Kabhi-kabhi oonche spikes wale neeche ghar**: window baar-baar apna sabse ooncha ghar khoti hai, jo chalta maximum tod deta hai.
- `B = 5 · 10^10` ke saath **`10^6` ke paas barabar oonchaiyan**: sahi runs me 50000 ghar hain, aur lambe runs `10^11` ke hain, jo `int` me ghoom kar saste dikhte hain.
- **Barabar oonchaiyon ke blocks**: kai runs sabse lambe ke liye barabar hain, `>=` ke against.

### Apna code kaise test karo

1 se 10 tak oonchaiyon aur kuch gharon guna ausat oonchai ke aas-paas budgets wale hazaaron random chhote tests par brute force se compare karo. Aise tests jodo jahan har ghar bahut ooncha ho, jahan saare ghar barabar hon, aur jahan ek ooncha ghar beech me ho. Phir speed ke liye `B = 10^18` wala ek bada test chalao.

### Aam galtiyan

Zyaadatar galtiyan window me hoti hain, idea me nahi.

- Kabhi na girne wala chalta maximum.
- `int` kharcha, ya `B` ko `int` me padhna.
- Sabse acche run ke liye `>` ki jagah `>=`.
- Front index nikalne par nahi, kharcha zyada hone par deque ka front hatana.
- `l <= r` bhool jaana, aur khaali deque padhna.
- Output me 0-based shuruaat.
- `l` ko ek-ek step khiskaane ki jagah window dobara shuru karna.

### Hamare tests ke edge cases

Ek ghar jo fit hai aur ek jo nahi, do ghar jahan sirf ek fit hai, sabse oonche gharon ke saath sabse bada budget, sirf beech ka chhota ghar fit hona, har ghar bahut ooncha, poori gali ka theek fit aur ek rupaya kam wala fit, shuru aur aakhir me ooncha ghar, chhote runs ke beech barabari, badhti oonchaiyan, barabar oonchaiyon ke blocks, spikes, valley shape, aur barabar oonchaiyan jahan `int` product ghoom jaata hai.

### Asli duniya me ye kahan dikhta hai

Kai kharche "sabse bura element guna ginti" hote hain: batch ke sabse bade item ke size ka saamaan kiraye par lena, delivery van ko uske sabse bade parcel aur stops ki ginti se paise dena, ya ek group ke liye hall book karna jisme uska sabse lamba banner aaye. "Budget me sabse lamba batch" tab theek yahi window hai. Yahi two-pointer-plus-deque pattern "sabse lamba stretch jahan maximum minus minimum zyada se zyada `k` ho" ka bhi jawab deta hai, jo monotonic deque chapter ki steady-batter problem hai.

### Interview follow-ups

- "Fit hone wale runs ki ginti print karo." Har `r` ke liye `l` se `r` tak ki har shuruaat fit hai (Step 1), to `r - l + 1` jodo. 64 bits lo: ginti `2 · 10^10` tak ja sakti hai.
- "Kharcha `(tallest - shortest) × length` hai." Do deques rakho, ek maximum ke liye aur ek minimum ke liye. Monotone property ab bhi sach hai.
- "Sawaalon ke beech ghar dobara range ja sakte hain (oonchaiyan badalti hain)." Window idea toot jaata hai; range maximum ke liye segment tree plus har shuruaat par binary search agla auzaar hai.
- "Theek `k` gharon ka sabse sasta run dhoondho." Ye tay size ka sliding window maximum hai: saada monotonic deque.
- "Gali ek gol ghera hai." Array dugna karo aur run ki lambai `n` tak seemit karo.

**Reflection: jab koi niyam window badhne par sirf mushkil hota hai, to sabse acchi shuruaat sirf aage badh sakti hai, aur two pointers har kaam ki window ek pass me dekh lete hain. Agar niyam ko window ka maximum chahiye, to monotonic deque use deta hai, aur har pointer step ko ek baar ginna poori cheez ko O(n) rakhta hai.**

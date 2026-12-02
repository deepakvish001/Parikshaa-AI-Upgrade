## Samasya

**`A`, `J`, `P` ke `n` letters ki ek row di gayi hai. Jitne kam ho sake utne letters badlo taaki kuch `k` padosi letters endless line `AJPAJPAJP...` ke ek tukde jaise padhein (tukda kisi bhi letter se shuru ho sakta hai). Badlaavon ki ginti print karo.**

```
Input:
4 3
APJP

Output:
1
```

Bachche 2 se 4 `P J P` pehente hain. Bachche 2 ko `A` me badlo aur wo `A J P` padhte hain, endless line ka ek tukda. 3 ka koi group pehle se taal me nahi hai, to 1 badlaav sabse kam hai.

## Samasya samjho

Ye ladder problem hai: statement ek kahani sunata hai aur koi tareeka nahi batata. To pehle kahani ko pakke niyamon me badalte hain.

Ek **group** `k` padosi bachche hain: kisi start `j` ke liye bachche `j, j + 1, ..., j + k - 1`. Kyunki aakhri bachcha `n` hai, start `1, 2, ..., n - k + 1` ho sakta hai, to `n - k + 1` groups hain.

Ek group **taal me** hai jab uske letters `AJPAJPAJP...` ke lagaatar `k` letters hon. Tukda 3 me se kisi bhi letter se shuru ho sakta hai, to 4 bachchon ke group ke liye theek 3 achhi readings hain:

```
start at A:  A J P A
start at J:  J P A J
start at P:  P A J P
```

Group taal me ho, iske liye use in 3 readings me se kisi ek ke barabar hona chahiye. Us reading ke liye badlaavon ki ginti un jagahon ki ginti hai jahan group ka letter reading se alag hai. Hume **har group aur har reading** par sabse chhoti ginti chahiye.

Wo details jo output tay karti hain:

- **Group J ya P se shuru ho sakta hai.** Sample 2 me `PAJPA` ko 0 badlaav chahiye. Jo hal pehle `A` par adta hai wo 2 kahega.
- **Hume sirf 1 group taal me chahiye**, poori row nahi. Baaki bachche kuch bhi pehen sakte hain.
- **Badlaav kisi bhi house me ho sakta hai.** To ek galat letter ki keemat theek 1 hai, sahi letter jo bhi ho.
- **Jawab zyada se zyada `k` hai**, kyunki poora group badal dena hamesha chalta hai. `k = 1` ke saath ye 0 hai, kyunki har akela letter line ka ek tukda hai.

Hal ka dhaancha, hal jaanne se pehle:

```
read s -> for every group of k and every reading: count wrong letters -> print the smallest count
```

### Input ke baare me sawaal

- Row kitni lambi? **1 se 2 · 10^5 tak.**
- Group kitna bada? **1 se `n` tak.** `k = n` matlab 1 group, poori row.
- Kaunse letters? **Sirf `A`, `J` aur `P`.**

### Output ke baare me sawaal

- Kya hamesha jawab hai? **Haan.** Zyada se zyada `k` badlaav.
- Kya ye 0 ho sakta hai? **Haan,** jab koi group pehle se taal me ho, aur `k = 1` par hamesha.
- Kya jawab `int` me samaata hai? **Haan,** ye zyada se zyada 2 · 10^5 hai. Is baar overflow ka jaal nahi; jaal ginti me hain.

> **Note:** Jab kahani kehti hai "ek endless line jo repeat hoti hai" aur "koi bhi start", to ek chhote case ke liye saare starts likh daalo. Yahan us list me sirf 3 entries hain. Cases ki chhoti, fixed ginti ishaara hai ki tum har ek ko bas aazma sakte ho.

Ab hum task jaante hain. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch cases haath se nikaalte hain.

**Example 1:** `n = 4, k = 3`, `APJP` → `1`.

**Kyun ye example?** Sabse accha group aakhri wala hai, bachche 2 se 4, aur uski sabse achhi reading `A` se shuru hoti hai. Jo loop aakhri group kabhi nahi aazmata, wo ise chhod deta hai aur 2 print karta hai.

**Example 2:** `n = 5, k = 5`, `PAJPA` → `0`.

**Kyun ye example?** Ikalauta group poori row hai, aur wo `P` se shuru hone wali reading ke saath taal me hai. Ye "reading `A` se hi shuru honi chahiye" wale idea ko pakadta hai.

**Example 3:** `n = 6, k = 6`, `AAAAAA` → `4`.

**Kyun ye example?** Length 6 ki har reading me theek 2 `A` hain, to har reading ko 4 badlaav chahiye. Ye dikhata hai ki jawab bada ho sakta hai, aur teeno 3 readings tie kar sakti hain.

Example 1 par index 0 se shuru karte hain. Groups hain bachche 1 se 3 (`APJ`) aur bachche 2 se 4 (`PJP`). Har ek ko length 3 ki 3 readings se milao:

```
group APJ:  vs AJP -> 2 wrong,  vs JPA -> 2 wrong,  vs PAJ -> 2 wrong
group PJP:  vs AJP -> 1 wrong,  vs JPA -> 3 wrong,  vs PAJ -> 2 wrong
```

Sabse chhota 1 hai: group `PJP` reading `AJP` ke against. Shabdon me yahi brute force hai.

Ab ise ek alag kone se dekhte hain. Har group par ek reading bichhane ki jagah, endless line ko **poori row** ke neeche ek baar bichhao. Agar line me bachche 1 ke neeche `A` hai, to bachcha 1 `A` hona chahiye, bachcha 2 `J`, bachcha 3 `P`, bachcha 4 `A`, aur aage aise hi. Us ek layout me, `k` bachchon ke har group ko 3 me se ek reading apne aap mil jaati hai: group `PJP` (bachche 2 se 4) ko `JPA` milta hai. Line ko 1 se khiskao to use `PAJ` milta hai; 2 se khiskao to `AJP`. To **poori row ke neeche line ke 3 layouts har group ki teeno 3 readings dhak lete hain.**

0-based code me, `pat = "AJP"` ke saath, layout `o` kehta hai ki bachche `i` ko `pat[(i + o) % 3]` pehenna chahiye, `o = 0, 1, 2` ke liye.

Statement ka wo clue jo tool ki taraf ishaara karta hai: "**`k` padosi bachche**" jinke andar ek ginti hai. Padosiyon ki fixed ginti, jo row par step-step khiskti hai, chapter "Sliding window of fixed size k: one in, one out" ki **fixed-size sliding window** hai. Ek layout me, har bachche par `1` ka nishaan lagao agar letter galat hai. Group ke badlaav uske andar ke nishaanon ki ginti hain. Group ko 1 step right khiskane se 1 bachcha aata hai aur 1 bachcha jaata hai, to ginti zyada se zyada 1 jod aur 1 ghataav se badalti hai.

Observations:

- **`n - k + 1` groups hain** aur **3 readings**, to `3 · (n - k + 1)` candidates.
- **1 layout me, group ki keemat uske andar ke galat nishaanon ki ginti hai.**
- **2 padosi groups `k - 1` bachche share karte hain.** Unhe dobara ginna bekaar kaam hai.
- **Jawab saare layouts aur saare groups par sabse chhoti ginti hai.**

### Brute force

Seedha tareeka har group ko har reading se shuru se ginta hai.

```
best = k
for j = 0 to n - k:              // group start
    for o = 0 to 2:              // reading
        c = 0
        for t = 0 to k - 1:
            if s[j + t] != pat[(t + o) % 3]: c = c + 1
        best = min(best, c)
print best
```

Ye sahi hai: ye har group aur har reading aazmata hai. Kitna slow hai? Ye `(n - k + 1) · 3 · k` letter comparisons karta hai. Har "saari windows shuru se" ginti ki tarah, ye product `k = n / 2` ke paas sabse bada hai: lagbhag `(n / 2) · 3 · (n / 2) = 3n^2 / 4`. `n = 2 · 10^5` par ye **3 · 10^10 comparisons** hain, tez code me bhi lagbhag 30 seconds, jabki limit 1 second hai (Java me 2). Hamara `brute.py` yahi idea hai, sirf chhote tests par use hota hai, aur iska Java version hamare bade tests par time out hota hai.

### Optimal

1 layout `o` fix karo. `i` ko 0 se `n - 1` tak chalao aur `cnt` rakho, aakhri `k` bachchon me galat letters ki ginti:

- **Bachcha `i` aata hai:** agar `s[i] != pat[(i + o) % 3]`, 1 jodo.
- **Bachcha `i - k` jaata hai** (sirf jab `i ≥ k`): agar `s[i - k] != pat[(i - k + o) % 3]`, 1 ghatao.
- **Jab `i ≥ k - 1`,** window me theek bachche `i - k + 1 .. i` hain, ek poora group. `cnt` ko `best` se milao.

Ye `o = 0, 1, 2` ke liye karo, har baar naye `cnt = 0` ke saath, aur `best` print karo.

Example 1, `APJP`, `k = 3`, par chalte hain.

Layout `o = 0` (line `A J P A`): galat nishaan `0 1 1 1`.

- `i = 0, 1`: group abhi poora nahi. `cnt = 0`, phir `1`.
- `i = 2`: `cnt = 2`. Group bachche 1 se 3: 2 galat. `best = 2`.
- `i = 3`: bachcha 4 aata hai (+1), bachcha 1 jaata hai (0). `cnt = 3`. Behtar nahi.

Layout `o = 1` (line `J P A J`): nishaan `1 0 1 1`. Groups: `2`, phir `2 + 1 - 1 = 2`. Behtar nahi.

Layout `o = 2` (line `P A J P`): nishaan `1 1 0 0`. Groups: `2`, phir `2 + 0 - 1 = 1`. Behtar: `best = 1`.

Hum 1 print karte hain. Haath wali table ke wahi 6 numbers (alag kram me), har ek zyada se zyada 2 chhote updates se mila.

Example 3, `AAAAAA` ke saath `k = 6`, ek achha doosra check hai kyunki sirf 1 group hai. Layout `o = 0` me line `A J P A J P` hai, to nishaan `0 1 1 0 1 1` hain aur group ki keemat 4 hai. `o = 1` me line `J P A J P A` hai, nishaan `1 1 0 1 1 0`, phir se 4. `o = 2` me line `P A J P A J` hai, nishaan `1 0 1 1 0 1`, phir se 4. Har layout 6 me se theek 2 bachchon ke neeche `A` rakhta hai, to jawab `6 - 2 = 4` hai. Yahan window kabhi nahi khiskti: wo `i = 5` par poori hoti hai, aakhri bachche par, aur wahi ek comparison poora jawab hai. Jo loop 1 step pehle ruk jaata hai wo yahan tak pahunchta bhi nahi.

**Ye sahi kyun hai?** Ek fixed layout ke liye, `i ≥ k - 1` wale bachche `i` ko process karne ke baad, `cnt` bachche `i - k + 1 .. i` me galat nishaanon ki ginti hai: har bachcha aate waqt ek baar joda jaata hai aur theek `k` steps baad jaate waqt ek baar hataya jaata hai. To us layout me har group ki keemat `best` se milayi jaati hai. 3 layouts har group ko teeno 3 readings dete hain, to har candidate dekha jaata hai. `best` `k` se shuru hota hai, jo hamesha pahunch me hai, to sabse chhota candidate jeet ta hai.

Ab lalchaane wale galat mod.

Pehla hai line ko sirf ek tareeke se bichhana, bachche 1 ke neeche `A` ke saath. Ye natural lagta hai, kyunki statement line ko `A` se shuru karke likhta hai. Example 1 par ikalauta layout `A J P A` hai, aur groups ki keemat 2 aur 3 hai, to ye 2 print karta hai. **Par ye galat jawab deta hai!** Asli jawab 1 ke liye line ko khiskana padta hai. Seekh: "group kisi bhi letter se shuru ho sakta hai" ka matlab hai pattern ka har shift allowed hai, aur period 3 ke pattern ke 3 shifts hain. Sab aazmao.

Doosra galat mod window ki seema hai. Agar tum galat nishaanon ke prefix counts banao aur group starts par `for (j = 0; j < n - k; j++)` se loop karo, to tum 1 group pehle ruk jaate ho. Aakhri group, jo aakhri bachche par khatam hota hai, kabhi aazmaya nahi jaata. Example 1 par wahi sabse accha group hai, to ye 2 print karta hai. Aur `k = n` ke saath loop kabhi chalta hi nahi, to ye `k` print karta hai, `PAJPA` ke liye bhi jahan jawab 0 hai. Ye is stage ki 10 aam galtiyon ka "window me off-by-one" item hai. Sudhaar `j <= n - k` hai. `k = n` se check karo: theek 1 group hona chahiye.

> **Note:** `n` items par size `k` ki fixed window ki `n - k + 1` positions hoti hain. "One in, one out" loop me pehli poori window `i = k - 1` par aati hai, aur aakhri `i = n - 1` par. Agar tum har `i ≥ k - 1` par bilkul end tak compare karo, to aakhri window chhoot hi nahi sakti.

Ek chupa hua jaal bhi hai: har layout ke liye `cnt` ko 0 par reset karna bhool jaana. Tab doosra layout pehle layout ki aakhri ginti se shuru hota hai aur uske saare numbers khisak jaate hain. Hamara code `cnt = 0` ko layout loop ke andar pehli line rakhta hai.

**C++: 3 layouts, har ek me 1 khiskti ginti.**

```cpp
const string pat = "AJP";
int best = k;
for (int o = 0; o < 3; o++) {
    int cnt = 0;
    for (int i = 0; i < n; i++) {
        if (s[i] != pat[(i + o) % 3]) cnt++;
        if (i >= k && s[i - k] != pat[(i - k + o) % 3]) cnt--;
        if (i >= k - 1 && cnt < best) best = cnt;
    }
}
cout << best << "\n";
```

Jaane wala bachcha `i - k` hai, `i - k + 1` nahi: bachcha `i` ke aane ke baad window `i - k + 1 .. i` honi chahiye, to usse theek pehle wala bachcha, `i - k`, bahar jaata hai.

**Java: yahi `charAt` ke saath.**

```java
String pat = "AJP";
int best = k;
for (int o = 0; o < 3; o++) {
    int cnt = 0;
    for (int i = 0; i < n; i++) {
        if (s.charAt(i) != pat.charAt((i + o) % 3)) cnt++;
        if (i >= k && s.charAt(i - k) != pat.charAt((i - k + o) % 3)) cnt--;
        if (i >= k - 1 && cnt < best) best = cnt;
    }
}
System.out.println(best);
```

String ko `in.next()` se padho; ye bina spaces ka 1 token hai, 2 · 10^5 letters tak.

## Code likho

Agar 3 layouts aur khiskti ginti saaf hain, to code chhota hai. Pehle sanity checks:

- Kya tum teeno 3 layouts aazmate ho, `o = 0, 1, 2`?
- Kya har layout ke liye `cnt` 0 par reset hota hai?
- Kya jaane wala bachcha `i - k` hai, jo sirf `i ≥ k` par hataya jaata hai?
- Kya tum `k - 1` se `n - 1` tak har `i` par compare karte ho, taaki aakhri group shaamil ho?
- Kya `best` `k` se shuru hota hai (ya `k` se bade kisi number se), 0 se nahi?

[[code-tabs]]

Saare 5 programs ek hi kaam karte hain: 3 layouts me se har ek ke liye, row par ek baar chalo, aakhri `k` bachchon me galat letters ki ginti ke saath, aur sabse chhoti poori-window ginti rakho. C string ko `scanf("%200004s", ...)` se ek fixed buffer me padhta hai; Java use `In` reader se 1 token ki tarah padhta hai; Python aur JavaScript poora input split karte hain.

## Jaancho aur seekho

Example 1 par code chalaate hain aur dekhte hain ki har layout me ginti kaise khiskti hai.

[[visual:march-dry-run]]

Pehle layout me groups ki keemat 2 aur 3 hai, doosre me 2 aur 2, aur teesre me 2 aur 1. Best pehle group par 2 tak girta hai aur aakhri layout ke bilkul aakhri group par 1 tak.

**Time complexity:** O(n). 3 layouts me se har ek row par 1 pass hai, har bachche par O(1) kaam ke saath, to `n = 2 · 10^5` par lagbhag `3n = 6 · 10^5` steps, `k = n / 2` ke paas brute force ke 3 · 10^10 ke saamne.

**Space complexity:** string ke liye O(n). Ginti ko sirf kuch variables chahiye.

Dilchasp observations:

- **Periodic pattern ki utni alignments hoti hain jitna uska period.** Period 3 matlab 3 layouts; sab aazmana sasta hai.
- **Pattern ko poori row ke neeche bichhana** "har group ko har reading se milao" ko har bachche par ek nishaan me badal deta hai.
- **Row par khiskta fixed group** ek fixed-size window hai: 1 bachcha andar, 1 bachcha bahar.
- **Jawab zyada se zyada `k` hai**, jo `best` ke liye safe shuruaati value hai.

Humne kaise test kiya:

- Brute force ne, har group ko har reading se ginkar, har chhota test check kiya.
- "Shifted" tests line ko aise bichhate hain ki bachche 1 ke neeche kabhi `A` na ho; wo 1-layout wale hal ko pakadte hain.
- Wo tests jinme sirf aakhri `k` bachche saaf hain, 1 group pehle rukne wale loop ko pakadte hain, aur `k = n` wale tests bhi.
- `k = 1` wale tests ko 0 print karna chahiye; sab-same rows sabse bade jawab deti hain.
- `n = 2 · 10^5` aur `n / 2` ke paas `k` wale tests recount version se lagbhag 3 · 10^10 comparisons karwaate hain.

Aam galtiyan (tool S4 ke chapter "Sliding window of fixed size k: one in, one out" se hai):

- Sirf wo layout aazmana jisme bachche 1 ke neeche `A` hai.
- Aakhri window chhod dena: `j <= n - k` ki jagah `j < n - k` (window me off-by-one, is stage ki 10 aam galtiyon ki list se).
- `i - k` ki jagah bachcha `i - k + 1` hatana, jo window ko `k` se 1 chhota bana deta hai.
- Layouts ke beech ginti reset karna bhool jaana.
- `best` ko 0 se shuru karna, taaki wo kabhi badle hi nahi.

Is chapter ke related problems: `calm-tomato-runs` (fixed length ki wo windows gino jinme koi bura pair nahi), `equal-ends-donation-boxes` (dono siron se 2 pointers), aur `staircase-gift-sets` (ek window jiski length badalti hai).

Interview follow-ups:

- **Agar pattern length `m` ki koi bhi string `q` ho, hamesha repeat hoti hui, to?** Wahi tareeka `m` layouts ke saath chalta hai, `pat[(i + o) % m]`, O(n · m) me. Bade `m` ke liye tez string tools hain, par wo baad me aate hain.
- **Agar bahut saare sawaal hon, har ek ka apna `k`, to?** 3 layouts me se har ek ke liye galat nishaanon ke prefix counts banao. Tab har group O(1) ka hai aur har `k` O(n) ka.
- **Agar har bachche ke badlaav ki keemat alag ho to?** Har galat bachche par 1 ki jagah uski keemat ka nishaan lagao. Window ab keematon ka sum rakhti hai, aur khiskne ka update wahi hai.
- **Agar hume sabse lamba group chahiye jo zyada se zyada `c` badlaavon se taal me aa sake, to?** Tab window ki length fixed nahi hai: use right par badhao, left par sikodo jab tak usme `c` se zyada galat nishaan hon. Ye variable-size window hai, 3 baar.

**Revision card:** 3 layouts `pat[(i + o) % 3]`; har ek ke liye `k` ki fixed window, 1 bachcha andar aur bachcha `i - k` bahar; har `i ≥ k - 1` par compare; har layout par ginti reset; O(3n).

**"Koi bhi start" wala repeating pattern bas kuch fixed layouts hai, aur `k` padosiyon ka group ek fixed window hai: har layout aazmao, har ek me ek baar khiskao, aur aakhri element par khatam hone wali window kabhi mat bhoolo.**

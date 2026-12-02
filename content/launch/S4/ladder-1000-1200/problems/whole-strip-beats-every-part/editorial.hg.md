## Samasya

**`t` arrays `a[1..n]` diye hain (values negative ho sakti hain). Har ek ke liye tay karo ki kya poore array ka sum lagaatar elements ke har doosre block ke sum se strictly bada hai.**

```
Input:
1
5
3 -1 4 -1 5

Output:
YES
```

Poori strip `3 - 1 + 4 - 1 + 5 = 10` kamaati hai. Jo sabse accha block poori strip nahi hai wo plots 3 se 5 hai, jo `4 - 1 + 5 = 8` kamaata hai. Baaki har block 8 ya kam kamaata hai. 10 un sabse strictly zyada hai, to jawab `YES` hai, chahe andar 2 plots ne ghaata kiya.

## Samasya samjho

Turant code par mat koodo. Pehle pakka karte hain ki hum kin blocks se compare karte hain, kyunki poori samasya "poori strip ke alawa har block" shabdon me chhupi hai.

Block plots `l..r` hai jahan `1 ≤ l ≤ r ≤ n`. Aise `n · (n + 1) / 2` blocks hain. Unme se theek 1 poori strip hai, `l = 1` aur `r = n`. Baaki sab wo hain jo beta chun sakta hai. Hume chahiye ki poori strip unme se **har ek** ko hara de.

Ab wo details jo output tay karti hain:

- **Strictly zyada.** Agar koi doosra block poori strip jitna kamaaye, to jawab `NO` hai. Example 2 ye dikhata hai: `5 -5 5` me akela plot 1 5 kamaata hai, poori strip jitna.
- **Profits negative ya 0 ho sakte hain.** Strip ke andar ghaate wala plot theek hai (Example 1), par kinaare par ghaate wala plot aksar nahi, kyunki uske bina wala block zyada kamaata hai.
- **Blocks khaali nahi hote.** Beta 1 ya zyada plots rakhta hai. "Kuch na rakho" wala total 0 ka option nahi hai.
- **`n ≥ 2`.** To hamesha kam se kam 1 doosra block hai, jaise akela plot 1.
- **1 file me `t` strips,** har ek ka jawab apni line par.

Hal ka dhaancha, hal jaanne se pehle:

```
read a strip -> total = sum of all plots -> best = largest total of a block that is not the whole strip -> YES if total > best
```

> **Note:** "Har X se strictly zyada" wahi hai jo "**sabse bade** X se strictly zyada". "Har ek ke liye" wali shart ko ek maximum me badalna aksar dheeme hal se tez hal ki taraf pehla kadam hota hai.

### Input ke baare me sawaal

- Kitne plots? **Ek strip me 2 se 2 · 10^5 tak,** aur poori file me zyada se zyada 2 · 10^5.
- Profit kitna bada? **-10^9 se 10^9 tak.**
- Kitni strips? **10^4 tak.** Unme se bahut si chhoti hain, to jawab har strip par bhaari kaam nahi kar sakta.

### Output ke baare me sawaal

- Total kitna bada ho sakta hai? **Size me `2 · 10^5 · 10^9 = 2 · 10^14` tak.** Iske liye C++ me `long long` aur Java me `long` chahiye. 10^9 ke 3 plots bhi 3 · 10^9 banate hain, `2^31 - 1` se zyada.
- Hum kya print karte hain? **`YES` ya `NO`,** capitals me, har strip ki 1 line.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Statement kisi auzaar ka naam nahi leta, to chalo clues padhte hain. Hum poori strip ko **sabse acche block** se compare karte hain: "har block se zyada" ka matlab "sabse bade block total se zyada". "Lagaatar elements ke block ka sabse bada total" chapter "Subarrays and Kadane" ki maximum subarray samasya hai. Mod exception me hai: poori strip khud competition me nahi honi chahiye. To asli sawaal hai: **jo sabse accha block poori strip nahi hai wo kya hai, aur sab aazmaaye bina use kaise dhoondhein?**

Contest me ise kaise pakdoge? Shart ko shabd dar shabd padho. "**Har** block se strictly zyada" maximum maangta hai. "Bagal bagal ke plots ka **block**" subarray kehta hai, to maximum ek maximum subarray sum hai. "Poori strip ke **alawa**" kehta hai ki aam jawab badalna padega, aur sahi aadat hai allowed blocks ko is se describe karna ki wo kya chhodte hain. Jo block kuch nahi chhodta wo poori strip hai, to har allowed block kinaare par kam se kam 1 plot chhodta hai. Wahi aakhri vaakya O(n) hal ki chaabi hai, aur iske liye koi algorithm nahi laga, sirf shabdon ko dhyaan se dekhna.

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `3 -1 4 -1 5` → `YES`.

**Kyun ye example?** Isme ghaate wale plots hain, par sirf andar. Jo bhi block kinaare ka plot chhodta hai wo ek positive plot chhodta hai, to kam kamaata hai. Ye dikhata hai ki sirf negatives jawab ko `NO` nahi banate.

**Example 2:** 3 strips: `5 -5 5`, `2 6 -9 3`, `-1 -1` → `NO`, `NO`, `NO`.

**Kyun ye example?** Ye haarne ke 3 tareeke dikhata hai. `5 -5 5` me akela plot 1 poori strip se **tie** karta hai (5 aur 5), aur tie `NO` hai. `2 6 -9 3` me plots 1 aur 2 ka block 8 kamaata hai, poori strip ke 2 se bahut zyada: **aage** ka block jeet-ta hai. `-1 -1` me har total negative hai, aur akela plot 1 (-1) poori strip (-2) ko hara deta hai.

**Example 3:** `1000000000 1000000000 1000000000` → `YES`.

**Kyun ye example?** Poori strip 3 · 10^9 kamaati hai aur sabse accha doosra block 2 · 10^9. Pehla `2^31 - 1`, lagbhag 2.1 · 10^9, se upar hai, to 32-bit sums wala program kachra dekhta hai.

Chalo Example 1 par index 0 se shuru karke blocks ko unki shuruaat ke hisaab se likhte hain. Profits `a[0..4] = 3, -1, 4, -1, 5` hain, aur total 10 hai.

- Plot 1 se shuru hone wale blocks: `3`, `2`, `6`, `5`, aur `10` (poori strip, allowed nahi).
- Plot 2 se shuru hone wale blocks: `-1`, `3`, `2`, `7`.
- Plot 3 se shuru hone wale blocks: `4`, `3`, `8`.
- Plot 4 se shuru hone wale blocks: `-1`, `4`.
- Plot 5 se shuru hone wala block: `5`.

Inme sabse bada 8 hai, plots 3 se 5. Dekho ki ye plots 2 se 5 (7) ko harata hai, kyunki plot 2 ghaata hai: sabse accha doosra block bas kinaare ke paas ke ghaate wale plots chhod deta hai. 10 8 se zyada hai, to `YES`. Aisi list me sirf 5 plots ke liye 15 numbers hain, aur haath se ek chhoot jaana aasaan hai; isiliye hum comparing ek checker se karwaayenge.

Observations:

- **Poori strip ke alawa har block plot 1 ya plot `n` chhodta hai.** Agar kisi block me plot 1 aur plot `n` dono hon, to unke beech ka sab kuch bhi hoga, aur wo poori strip hogi.
- **To har doosra block `a[1..n-1]` ke andar ya `a[2..n]` ke andar hai.** Aur un 2 hisson ke andar ka har block aisa block hai jo poori strip nahi. 2 hisse theek bete ki choices batate hain.
- **Sabse accha doosra block 2 maximum subarray jawabon me bada wala hai:** ek `a[1..n-1]` ka, ek `a[2..n]` ka.
- **Tie `NO` hona chahiye.** To aakhri test `total > best` hai, `total >= best` nahi.

### Brute force

Seedha tareeka har block ko running sum ke saath aazmaata hai.

```
ok = true
for l = 1 to n:
    s = 0
    for r = l to n:
        s = s + a[r]
        if (l, r) is not (1, n) and s >= total: ok = false
print ok ? YES : NO
```

Ye saaf taur par sahi hai: ye har wo block check karta hai jo beta chun sakta hai, aur `>=` ties pakadta hai. Kitna dheema hai? Ye `n · (n + 1) / 2` blocks dekhta hai. `n = 2 · 10^5` ke liye ye lagbhag **2 · 10^10** jod hain. Tez C++ shayad 10^9 simple kadam per second karta hai, to isme kai seconds lagte hain, aur limit 1 second hai. Pehle bure block par ruk jaana bhi ise nahi bachata: jab jawab `YES` ho, koi block bura nahi, aur har block check karna padta hai. Isi wajah se hamare sabse bade tests 2 · 10^5 plots ki `YES` strips hain. Chhote tests par ye perfect checker hai, aur yahi hamara `brute.py` hai.

> **Note:** "Early exit" brute force ko sirf un inputs par tez banata hai jahan wo exit karta hai. Hamesha poocho ki kaunsa jawab use poora chalne par majboor karta hai, aur pakka karo ki tests me us jawab wale bade inputs hon.

### Optimal

Hume array ke ek hisse ke andar sabse accha block chahiye. Wo Kadane ka pass hai. Left se right chalo aur `cur` rakho, us block ka sabse accha total jo **current plot par khatam hota hai**:

```
cur = max(a[i], cur + a[i])
```

Ya to `i` par khatam hone wala sabse accha block akela plot `i` hai, ya `i - 1` par khatam hone wala sabse accha block jisme plot `i` joda gaya. `i` par aur kuch khatam nahi ho sakta. `best` ko dekhe gaye sabse bade `cur` ki tarah rakho.

To 1 strip ka plan:

1. `total = a[1] + ... + a[n]`.
2. `a[1..n-1]` par Kadane, `a[2..n]` par Kadane. `best` = dono passes ka sabse bada `cur`.
3. Agar `total > best` to `YES` print karo, warna `NO`.

Chalo Example 1 chalaate hain. Pass 1 plots 1 se 4 (`3 -1 4 -1`) ko dhakta hai:

```
plot:  1   2   3   4
a:     3  -1   4  -1
cur:   3   2   6   5
best:  3   3   6   6
```

Pass 2 plots 2 se 5 (`-1 4 -1 5`) ko dhakta hai:

```
plot:  2   3   4   5
a:    -1   4  -1   5
cur:  -1   4   3   8
best:  6   6   6   8
```

`best = 8` (plots 3 se 5, jaise haath wali list me). `10 > 8`, to `YES`.

Ab Example 2 ki pehli strip, `5 -5 5`, total 5. `5 -5` par pass 1: `cur` 5, phir 0; best 5. `-5 5` par pass 2: `cur` -5, phir 5; best 5 hi rehta hai. `5 > 5` false hai, to `NO`. Tie isliye pakda jaata hai kyunki comparison strict hai.

Example 2 ki baaki 2 strips bhi aise hi chalti hain. `2 6 -9 3` ke liye total 2 hai. `2 6 -9` par pass 1 `cur` = 2, 8, -1 deta hai, to `best` pehle hi 8 hai, aur `2 > 8` fail hota hai: `NO`. `-1 -1` ke liye total -2 hai. `best` `a[1] = -1` se shuru hota hai, `-1` par pass 1 use rakhta hai, `-1` par pass 2 use rakhta hai, aur `-2 > -1` fail hota hai: `NO`. Dono haath wali wajahon se milte hain: aage ka block jo zyada kamaata hai, aur akela plot jo poori strip se kam ghaata karta hai.

**Ye sahi kyun hai?** Poori strip ke alawa har block plot 1 ya plot `n` chhodta hai, to wo `a[1..n-1]` ya `a[2..n]` ke andar hai, aur us hisse par Kadane ka pass use dekhta hai (uska total uske aakhri plot ke `cur` se zyada nahi, aur `cur ≤ best`). Ulta, har `cur` 2 hisson me se 1 ke andar ke ek asli block ka total hai, aur aisa block kabhi poori strip nahi hota. To `best` theek bete ki choices me sabse bada total hai. Poori strip un sabko strictly theek tab harati hai jab `total > best`.

`cur = max(a[i], cur + a[i])` `i` par khatam hone wala sabse accha block kyun deta hai? `i` par khatam hone wala block ya to akela `[i]` hai ya `j < i` ke saath `[j..i]`, aur sabse accha `[j..i]` `i - 1` par khatam hone wala sabse accha block plus `a[i]` hai. Yahi Kadane ka poora idea hai, aur isi wajah se pass O(n) hai.

Isi jawab ko dekhne ka doosra tareeka hai, aur ye accha check deta hai. Poori strip ek block aur uske bahar ke plots ka jod hai. Agar block `[l..r]` poori strip nahi, to uske bahar ke plots ek **prefix** `a[1..l-1]` aur ek **suffix** `a[r+1..n]` hain, unme se kam se kam 1 khaali nahi. Poori strip block ko theek tab harati hai jab wo bahar ke plots milkar 0 se zyada hon. Block ko "ek prefix ke alawa sab" ya "ek suffix ke alawa sab" lene par milta hai:

```
YES  <=>  every proper prefix a[1..k] (k < n) has sum > 0
          and every proper suffix a[k..n] (k > 1) has sum > 0
```

Aur ye kaafi bhi hai: aam block ke liye bahar ka hissa ek proper prefix plus ek proper suffix hai (kam se kam 1 khaali nahi), har ek ka sum positive ya wo khaali, to milkar 0 se zyada. Ye 2 running sums ke saath O(n) check hai, aur bahut logon ko ise prove karna aasaan lagta hai. 2 nazariye har test par same jawab dete hain.

Ye raha wo check code me, dono languages me ek hi soch. 1 running sum left se pehle `n - 1` plots par badhta hai, 1 right se aakhri `n - 1` plots par badhta hai, aur jo bhi sum 0 se upar nahi wo `NO` matlab:

```cpp
long long left = 0, right = 0;
bool ok = true;
for (int k = 0; k < n - 1; k++) {
    left += a[k];             // a[0..k], a proper prefix
    right += a[n - 1 - k];    // a[n-1-k..n-1], a proper suffix
    if (left <= 0 || right <= 0) ok = false;
}
```

```java
long left = 0, right = 0;
boolean ok = true;
for (int k = 0; k < n - 1; k++) {
    left += a[k];             // a[0..k], a proper prefix
    right += a[n - 1 - k];    // a[n-1-k..n-1], a proper suffix
    if (left <= 0 || right <= 0) ok = false;
}
```

Loop `k = n - 2` par rukta hai, to koi bhi sum kabhi poori strip nahi banta. Example 1 par prefixes 3, 2, 6, 5 hain aur suffixes 5, 4, 8, 7: sab positive, `YES`. `1 2 3 -6` par pehla suffix -6 hai: `NO`.

Ab lalchaane wale galat mod.

Pehla hai **poori** strip par Kadane chalana aur `YES` kehna jab uska best total ke barabar ho. Idea hai "poori strip sabse accha block hai". Example 2 ke `5 -5 5` par sab par Kadane 5 paata hai, jo total ke barabar hai, to ye `YES` print karta hai. **Par ye galat jawab deta hai!** Akela plot 1 bhi 5 kamaata hai. "Poori strip **ek** sabse accha block hai" aur "poori strip har doosre block ko harati hai" ek baat nahi. Seekh: jab shart "strictly" kahe, to comparison operator use uthata hai, aur jis maximum me wahi cheez shaamil ho jisse compare kar rahe ho wo tie aur jeet me fark nahi bata sakta.

Doosra hai sirf 1 taraf check karna. "Har proper prefix positive hona chahiye" poori shart jaisa lagta hai, kyunki strip plot 1 se "badhti" hai. `1 2 3 -6` par 1, 2 ya 3 plots ka har prefix positive hai, to ye `YES` print karta hai. Par plots 1 se 3 6 kamaate hain, poori strip ke 0 se zyada. Aakhri plot ghaata hai, aur sirf suffix check use dekhta hai. 2 sharten symmetric hain, aur dono chahiye.

Teesra ek baareek mod hai jo yahan nuksaan nahi karta: `best` ko 0 se shuru karna, jaise bahut se Kadane codes karte hain jab khaali block allowed ho. Kya ye jawab badal sakta hai? Ye tabhi maayne rakhta hai jab har asli block negative ho. Tab total bhi negative hai, aur 0 aur asli best dono total se kam se kam barabar hain, to jawab dono taraf `NO` hai. Aisa case check karna faayde ka hai, par is samasya me ye kuch nahi todta. Doosri samasyaon me todta hai, to `best` ko ek asli block se shuru karo, jaise `a[1]`.

Chautha hai 32-bit sums. Har profit `int` me aata hai, par Example 3 ka poora total 3 · 10^9 hai. 32 bits me 3 · 10^9 ghoom kar -1294967296 ban jaata hai, aur program `NO` print karta hai.

**C++: 2 Kadane passes, 64-bit sums.**

```cpp
long long total = 0;
for (auto &x : a) total += x;
long long best = a[0];
for (int pass = 0; pass < 2; pass++) {
    int lo = (pass == 0) ? 0 : 1, hi = (pass == 0) ? n - 2 : n - 1;
    long long cur = 0;
    for (int i = lo; i <= hi; i++) {
        cur = max(a[i], cur + a[i]);
        best = max(best, cur);
    }
}
cout << (total > best ? "YES" : "NO") << "\n";
```

0-based indices ke saath, pass 1 `a[0..n-2]` hai (aakhri plot ke bina) aur pass 2 `a[1..n-1]` (pehle ke bina). Har pass ke liye `cur` 0 se dobara shuru hota hai, to pehla `max(a[lo], 0 + a[lo])` bas `a[lo]` hai. `best` `a[0]` se shuru hota hai, ek asli block jo poori strip nahi.

**Java: wahi `long` ke saath.**

```java
long total = 0;
for (int i = 0; i < n; i++) total += a[i];
long best = a[0];
for (int pass = 0; pass < 2; pass++) {
    int lo = (pass == 0) ? 0 : 1, hi = (pass == 0) ? n - 2 : n - 1;
    long cur = 0;
    for (int i = lo; i <= hi; i++) {
        cur = Math.max(a[i], cur + a[i]);
        best = Math.max(best, cur);
    }
}
out.append(total > best ? "YES\n" : "NO\n");
```

`a` ek `long[]` hai, to `cur + a[i]` 64 bits me nikalta hai. `n` ke 2 · 10^5 tak numbers aur 10^4 strips ke saath, `In` reader se padho aur jawab ek `StringBuilder` me jama karo.

## Code likho

Agar "ek kinaara chhodta hai" wala idea saaf hai, to ye hissa chhota hai. Pehle sanity checks:

- Kya 2 passes theek `a[1..n-1]` aur `a[2..n]` dhakte hain, aur kabhi poori strip ko 1 block ki tarah nahi?
- Kya doosre pass ke liye `cur` dobara shuru hota hai?
- Kya `best` ek asli block (`a[1]`) se shuru hota hai, kisi aisi value se nahi jo bahut oonchi ho sakti hai?
- Kya aakhri test strict hai, `total > best`?
- Kya saare sums 64-bit hain?
- Kya tum `YES` / `NO` capitals me print karte ho, har strip ka 1?

[[code-tabs]]

Saare 5 programs ek strip padhte hain, uska total jodte hain, aakhri plot ke bina strip par aur pehle plot ke bina strip par Kadane ka pass chalaate hain, aur strictly compare karte hain. C++, Java aur C 64-bit integers use karte hain. JavaScript numbers 2^53, lagbhag 9 · 10^15, tak exact hain, to 2 · 10^14 ke sums safe hain. Java aur C++ output jama karke ek baar print karte hain.

## Jaancho aur seekho

Chalo Example 1 par code chalaate hain aur 2 passes dekhte hain.

[[visual:strip-dry-run]]

Pass 1 `3 -1 4 -1` dekhta hai aur best 6 (plots 1 se 3) tak pahunchta hai. Pass 2 `-1 4 -1 5` dekhta hai aur 8 (plots 3 se 5) tak pahunchta hai. Total 10 8 se bada hai, to `YES`.

**Time complexity:** har strip ke liye O(n): total ke liye 1 pass aur `n - 1` plots ke 2 Kadane passes, to lagbhag `3n` kadam, aur poori file ke liye O(2 · 10^5). Brute force O(n²) hai, 2 · 10^5 plots ki 1 strip ke liye lagbhag 2 · 10^10 block sums.

**Space complexity:** strip rakhne ke liye O(n). Prefix aur suffix wala nazariya to 2 running sums ke saath O(1) extra space me bhi ho sakta hai.

Dilchasp observations:

- **"Har doosra block" ka shape simple hai.** Wo ek kinaara chhodta hai, to 2 thode chhote arrays par 2 Kadane passes use theek dhak lete hain.
- **"Har ek se strictly zyada" matlab "sabse bade se strictly zyada".** Phir strict chinh ties tay karta hai.
- **Block ka bahar ka hissa ek prefix plus ek suffix hai.** Isse sawaal "kya saare proper prefixes aur suffixes positive hain" ban jaata hai, usi niyam ka alag proof.
- **Andar negative theek hai, kinaaron par negative nahi.** Kinaare theek wahi hain jo prefix aur suffix checks dekhte hain.
- **Khaali block se yahan jawab nahi badalta,** par sirf isliye ki `YES` ke liye positive total chahiye. Aisa "kya ye maayne rakhta hai?" check har baar karne layak hai.

Humne kaise test kiya:

- O(n²) brute force ne har chhota test check kiya.
- Andar bahut se ghaate wale plots ke saath `YES` banayi gayi strips, taaki laparwah "sab positive hone chahiye" idea fail ho.
- Tie wali strips: `YES` strip ke aage ek pair `x, -x`, taaki baaki strip poori ke barabar ho. Ye "sab par Kadane total ke barabar" ko pakadta hai.
- Aisi strips jinke aakhri 2 plots `y, -y` hain, taaki aakhri plot par khatam hone wala block positive na ho. Ye "sirf prefixes" ko pakadta hai.
- Har jagah 10^9 wali strips, 6 · 10^4 plots tak, 32-bit sums ke khilaaf.
- 2 · 10^5 plots ki `YES` strips, jahan brute force ka koi early exit nahi aur use lagbhag 2 · 10^10 kadam chahiye.
- 1 file me 10^4 chhoti strips, taaki har strip ka kaam aur output halka rahe.

Kuch edge tests, haath se nikaale hue, dikhate hain ki har ek kis liye hai:

- `0 5`: akela plot 2 5 kamaata hai, poori strip jitna. Tie, to `NO`. Sirf strict test ise sahi karta hai.
- `2 -1 2`: total 3 hai; sabse acche doosre blocks 2 akele end plots hain, har ek 2. `YES`, andar ghaate ke saath.
- `1 2 3 -6`: saare prefixes positive hain, par plots 1 se 3 6 kamaate hain aur poori strip 0. `NO`, aur sirf suffix wali taraf ise dekhti hai.
- `4 -2 -2 5 -1 2`: plots 1 se 3 theek 0 kamaate hain, to plots 4 se 6 poori strip jitna kamaate hain, 6. Strip ke beech chhupe tie se `NO`.
- `0 0` aur `0 0 0`: har block 0 kamaata hai, poore jitna. Do baar `NO`.

Common mistakes:

- Tie ko jeet maanna, `>=` se ya "sabse accha block total ke barabar" se. Ye strict vs non-strict jaal hai; stage list me ye **comparator with <=** galti ke bagal me baitha hai, kyunki dono barabar ka chinh wahan lagaate hain jahan niyam me nahi.
- Sirf prefixes (ya sirf suffixes) check karna: chhoota hua case. 2-taraf wala niyam chapter "Prefix sums" se aata hai.
- 32-bit sums: stage ki galti **overflow**.
- Poore array par Kadane chalana, to poori strip khud se muqabla karti hai. Chapter "Subarrays and Kadane" pass deta hai; ye samasya kehti hai ki uski range dhyaan se chuno.
- Saare blocks aazmaana, jo `YES` strips par time out hota hai.
- Aisi samasyaon me `best` 0 se shuru karna jahan har block negative ho sakta hai: yahan nuksaan nahi, kai rishtedaar samasyaon me galat, jaisa chapter "Subarrays and Kadane" chetaata hai.

Is ladder ke related problems: `price-orders-in-bulletins` (range niyam running sums me badla), `telegraph-retries-letter-count` (har jagah prefixes), aur `quarter-turn-board-repaint` (ek chhota proof tay karta hai ki kya compare karna hai).

Interview follow-ups:

- **Agar bete ko kam se kam `k` plots rakhne hon?** Doosre blocks ab bhi wahi hain jo ek kinaara chhodte hain, par ab lambai kam se kam `k`. Kadane ka minimum-length version use karo: `i` par khatam hone wala, lambai `≥ k` wala sabse accha block `pre[i] - min(pre[0..i-k])` hai.
- **Agar wo 2 alag blocks rakh sake?** Tab har split point ke liye left ka sabse accha block aur right ka sabse accha block nikaalo (2 Kadane passes, har taraf se ek), aur jodo.
- **Agar sirf YES ya NO nahi, sabse accha doosra block print karna ho?** Jis pass ne use paaya usme track karo ki `cur` kahan dobara shuru hua aur `best` aakhri baar kahan sudhra.
- **Agar strip ek gola ho, to block ghoom kar aa sake?** Ghoomne wala block poora gola minus beech ka ek na ghoomne wala block hai, to sabse accha ghoomne wala total `total - (smallest block)` hai. Dono kism sambhalo, aur poore gole ko phir bhi bahar rakho.
- **Agar sawaalon ke beech profits badlein?** Segment tree jo har segment ke liye uska total, sabse accha prefix, sabse accha suffix aur sabse accha block rakhe, har update ke baad "range me sabse accha block" O(log n) me de sakta hai. Wo aage ka stage hai.
- **Agar `n = 1` allowed hota?** Tab bete ke paas chunne ko koi block nahi, aur "har doosre block ko harati hai" bina kuch check kiye sach hai: `YES`. Hamara code badalna padta, kyunki wo `best` `a[1]` se shuru karta hai, jo tab khud poori strip hoti.
- **Agar ye bhi batana ho ki poori strip kitne se jeet-ti hai?** `total - best` print karo. Ye theek `YES` ke liye positive hai, aur Ramdeen ko batata hai ki sirf sabse accha tukda rakhne se wo kitna khote hain.

**Revision card:** poore ke alawa har block `a[1]` ya `a[n]` chhodta hai; Kadane (`cur = max(a[i], cur + a[i])`) `a[1..n-1]` par aur `a[2..n]` par; `YES` tabhi jab `total > best`, strictly; barabar "saare proper prefixes aur suffixes > 0"; O(n), 64-bit.

**Jab kisi cheez ko apne har hisse ko harana ho, to hisson ko is se describe karo ki wo kya chhodte hain; yahan har hissa ek kinaara chhodta hai, to 2 chhote Kadane passes aur 1 strict comparison faisla kar dete hain.**

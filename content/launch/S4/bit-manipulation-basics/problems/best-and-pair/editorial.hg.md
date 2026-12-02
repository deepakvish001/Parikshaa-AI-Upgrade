## Samasya

**`2^30` se chhoti `n` values `a[i]` di hain; saare pairs `i < j` par sabse bada `a[i] & a[j]` print karo, aur kitne pairs `i < j` us tak pahunchte hain.**

```
Input:
7
12 9 14 17 7 13 6

Output:
12 3
```

12, 14 aur 13 binary me `1100`, `1110` aur `1101` hain. Inme se koi bhi 2 theek `1100 = 12` share karte hain, aur koi jodi isse behtar nahi. To sabse bada score 12 hai, aur 3 pairs `(12, 14)`, `(12, 13)` aur `(14, 13)` us tak pahunchte hain.

## Samasya samjho

Turant code par mat koodo. Sawaal ke 2 hisse hain, ek maximum aur ek ginti, aur ginti par hi zyadatar hal toot-te hain. To chalo ise dheere padhte hain.

- **Input `n` topic cards hain,** har ek `2^30` se chhota number. Bit `b` 1 hai jab student topic `b` jaanta hai. Bits 0 se gine jaate hain, sabse neeche wala bit.
- **Jodi ka score unke 2 cards ka AND hai:** wo topics jo dono jaante hain, har ek `2^b` points ka.
- **Hume saare pairs `i < j` par sabse bada score chahiye.** Pair 2 alag positions hain. Same card wale 2 students phir bhi 2 students hain.
- **Hume ye bhi chahiye ki kitne pairs us sabse bade score tak pahunchte hain.** Theek us score wala har pair `i < j` ek baar ginta hai.

**"Topic `b` ke `2^b` points" number `a[i] & a[j]` jaisa hi kyun hai?** Kyunki binary number theek apne 1 bits par `2^b` ka jod hai. AND wo bits rakhta hai jo dono cards me hain, to uski value saanjhe topics ke points ka jod hai. Isse poore problem ki mukhya baat bhi milti hai: `2^b` bada hai `2^0 + 2^1 + ... + 2^(b - 1) = 2^b - 1` se. **Ek upar ka topic saare neeche ke topics ko milaakar hara deta hai.**

> **Note:** Interview me pehle poochho "kya alag positions par barabar values alag pairs ginti hain?" aur "agar koi jodi kuch share na kare to?". Yahan jawab haan hain, aur tab sabse bada score 0 hai aur har pair ginta hai, unme se `n(n - 1)/2`.

Hal ka dhaancha, hal jaane se pehle:

```
read n and a[1..n] -> find the best score without trying every pair -> count the pairs that reach it -> print 2 numbers
```

### Input ke sawaal

- Kitne students? **2 se 2 · 10^5 tak.** To hamesha kam se kam 1 pair hai.
- Card kitna bada? **0 se `2^30 - 1 = 1073741823` tak.** Ye `int` me aata hai.
- Kya cards dohra sakte hain? **Haan.** Kai students ka same card ho sakta hai.
- Kya card 0 ho sakta hai? **Haan.** Wo student koi topic nahi jaanta.

### Output ke sawaal

- Kya print karte hain? **1 line par 2 numbers:** sabse bada score aur pairs ki ginti.
- Sabse bada score kitna bada? **`2^30` se neeche,** kyunki AND kabhi kisi bhi card se bada nahi hota.
- Ginti kitni badi? **`n(n - 1)/2` tak,** jab har pair barabar ho, jaise jab saare cards barabar hon. `n = 2 · 10^5` ke liye ye `19999900000` hai, lagbhag `2 · 10^10`. **Iske liye 64 bits chahiye:** C++ me `long long`, Java me `long`.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch cases haath se dekhte hain.

**Example 1:** `12 9 14 17 7 13 6` → `12 3`.

**Kyun ye example?** Sabse bade card, 17, me ek aisa topic hai jo kisi aur ke paas nahi, to wo bekaar hai. Sabse bada score 3 aise cards se aata hai jo sab alag hain par same 2 upar ke bits share karte hain, to 3 pairs barabar hain.

**Example 2:** `8 7 6` → `6 1`.

**Kyun ye example?** Ye sabse seedha shortcut tod deta hai. 2 sabse bade cards, 8 aur 7, kuch share nahi karte: `1000 & 0111 = 0`. Sabse achhi jodi `7 & 6 = 110 = 6` hai.

**Example 3:** `1 2 4 8 16` → `0 10`.

**Kyun ye example?** Koi 2 cards bit share nahi karte, to sabse bada score 0 hai aur `5 · 4 / 2 = 10` me se har pair us tak pahunchta hai. Yahan 0 ya 1 ki ginti galat hogi.

**Example 4:** `7 7 7 7` → `7 6`.

**Kyun ye example?** Saare cards barabar. Har pair 7 score karta hai, to ginti `4 · 3 / 2 = 6` hai. `2 · 10^5` barabar cards ke saath ye case sabse badi ginti deta hai.

**Example 5:** `12 13 14 15 4 4` → `14 1`.

**Kyun ye example?** 4 cards bits 3 aur 2 share karte hain, par sirf 14 aur 15 bit 1 bhi share karte hain. Jawab sikudta jaata hai, aur ant me sirf 1 pair bachta hai.

Chalo Example 2 par seedhe tareeke se shuru karte hain, index 0 se, har pair try karke.

- `(0, 1)`: `8 & 7 = 1000 & 0111 = 0`. Best 0, ginti 1.
- `(0, 2)`: `8 & 6 = 1000 & 0110 = 0`. Best ke barabar: ginti 2.
- `(1, 2)`: `7 & 6 = 0111 & 0110 = 0110 = 6`. Bada: best 6, ginti 1.

**Jawab `6 1` hai.** Yahi hamara brute force hai.

### Brute force

Har pair `i < j` try karo. Ab tak ka best score aur us tak pahunchne wale pairs ki ginti rakho.

```
best = -1, count = 0
for i = 0 .. n - 1:
    for j = i + 1 .. n - 1:
        v = a[i] & a[j]
        if v > best: best = v, count = 1
        else if v == best: count = count + 1
print best, count
```

Ye saaf sahi hai: ye har pair ko ek baar dekhta hai. `best` ko `-1` se shuru karne se pehla pair hamesha jeet-ta hai, chahe uska score 0 ho.

Ye kitna dheema hai? `n(n - 1)/2` pairs hain. `n = 2 · 10^5` ke liye ye lagbhag `2 · 10^10` hai. Hamari machine par C++ version ko iske liye 10 seconds se zyada chahiye, jabki limit 1 second hai. Kuch hazaar cards ke liye ye achha checker hai.

**Pehle ek galat raasta.** Sabse bada score ek maximum hai, to haath sabse bade cards ki taraf jaata hai: sort karo, aur 2 sabse badon ka AND lo. Example 2 par ye hai `8 & 7 = 0`. **Lekin ye galat jawab hai!** Jawab 6 hai. Bada card apne top bit ki wajah se bada hai, aur agar kisi aur card me wo top bit nahi, to wo card har jodi me bekaar hai. Example 1 par yahi idea `17 & 14 = 0` chunta hai. **Seekh: jodi ka AND jodi ki values ki tarah order me nahi chalta. Maayne ye rakhta hai ki 2 cards kaunse bits share karte hain, upar se shuru karke.**

To chalo bit-ba-bit sochte hain, upar se, mukhya baat use karke: **ek upar ka bit saare neeche ke bits ko milaakar hara deta hai.**

Example 1 ko binary me dekho:

| card | bit 4 | bit 3 | bit 2 | bit 1 | bit 0 |
|---|---|---|---|---|---|
| 12 | 0 | 1 | 1 | 0 | 0 |
| 9 | 0 | 1 | 0 | 0 | 1 |
| 14 | 0 | 1 | 1 | 1 | 0 |
| 17 | 1 | 0 | 0 | 0 | 1 |
| 7 | 0 | 0 | 1 | 1 | 1 |
| 13 | 0 | 1 | 1 | 0 | 1 |
| 6 | 0 | 0 | 1 | 1 | 0 |

- **Bit 4.** Sirf 17 me hai. Koi jodi ise share nahi kar sakti, to jawab me bit 4 nahi. Kuch nahi badalta.
- **Bit 3.** 12, 9, 14 aur 13 me hai: 4 cards. Inki jodi kam se kam `2^3 = 8` score karti hai, aur bit 3 ke bina koi bhi jodi zyada se zyada `2^3 - 1 = 7` score karti hai. To **sabse achhi jodi in 4 cards me se 2 honi chahiye,** aur jawab me bit 3 hai. Ab se sirf ye 4 candidates hain.
- **Bit 2.** Candidates me se 12, 14 aur 13 me hai: 3 cards. Wahi tark: inki jodi kam se kam `8 + 4 = 12` score karti hai, candidates ki kisi bhi aur jodi se zyada. Jawab me bit 2 hai, aur candidates ab 12, 14 aur 13 hain.
- **Bit 1.** Candidates me se sirf 14 me hai. 1 card jodi nahi bana sakta. Jawab me bit 1 nahi, aur candidates jaise hain waise rehte hain.
- **Bit 0.** Sirf 13 me hai. Jawab me bit 0 nahi.

Jawab `1100 = 12` hai, aur candidates 12, 14 aur 13 hain.

Observations:

- **Jawab ke bits upar se tay karo.** Ek upar ka bit saare neeche ke bits ko milaakar se zyada tay karta hai, to hum use kabhi neeche ke bits ke badle nahi chhod sakte.
- **Sirf wo cards rakho jo ab bhi sabse achhi jodi me ho sakte hain.** Jab jawab me ek bit aa gaya, to us bit ke bina wala card hamesha ke liye bahar.
- **Jo bit 2 se kam candidates me hai, use bas chhod do.** Use chhodne se koi bahar nahi hota.
- **Candidate list kabhi 2 cards se neeche nahi jaati.** Hum use tabhi chhota karte hain jab kam se kam 2 cards me wo bit ho.

### Optimal

Ye raha greedy:

```
ans = 0
cand = all cards
for b = 29 down to 0:
    withb = the cards in cand that have bit b
    if size of withb >= 2:
        cand = withb
        ans = ans | (1 << b)
c = size of cand
print ans, c * (c - 1) / 2
```

Ab ginti. **Ye theek `c(c - 1)/2` kyun hai?** 2 baatein ise chalaati hain.

- **Baat 1: aakhri candidates theek wo cards hain jinme `ans` ka har bit hai.** Card list se sirf us bit `b` par nikalta hai jo `ans` me jaata hai, aur tabhi jab usme bit `b` na ho. To bacha har card `ans` ka har bit rakhta hai. Aur jis card me `ans` ka har bit hai wo kabhi nahi nikalta, kyunki jab bhi koi bit chuna jaata hai us pal wo bit usme hai.
- **Baat 2: aakhri candidates ki har jodi theek `ans` score karti hai.** Dono cards me `ans` ke saare bits hain, to unke AND me bhi `ans` ke saare bits hain: number ki tarah wo kam se kam `ans` hai. Par `ans` kisi bhi jodi ka sabse bada score hai (ye neeche prove karte hain), to AND bada nahi ho sakta. Jo number `ans` ke saare bits rakhe aur `ans` se bada na ho, wo khud `ans` hai.

Aur ulta bhi: theek `ans` score wali jodi ke 2 cards dono me `ans` ka har bit hai, to Baat 1 se dono candidates hain. To sabse bade score wale pairs theek candidates ke pairs hain, aur wo `c(c - 1)/2` hain.

**`ans` sach me sabse bada score kyun hai?** Ye pahuncha jaata hai: candidate list me hamesha kam se kam 2 cards hain, aur unme se koi bhi 2 kam se kam `ans` score karte hain. Aur ise koi nahi harata: maan lo ek jodi `x, y` ne `v > ans` score kiya. Sabse upar ka wo bit `b` lo jahan `v` aur `ans` alag hain. Kyunki `v > ans`, wahan `v` me 1 hai aur `ans` me 0. `b` ke upar `v` aur `ans` milte hain, to `x` aur `y` me `b` ke upar `ans` ka har bit hai, matlab jab greedy ne bit `b` dekha tab dono abhi bhi candidates the. Aur dono me bit `b` hai, kyunki `v = x & y` me hai. To kam se kam 2 candidates me bit `b` tha, aur greedy bit `b` ko `ans` me daal deta. Ye virodh hai. To koi jodi `ans` ko nahi harati.

Example 5 jaancho: `12 13 14 15 4 4`. Bit 3: 12, 13, 14, 15 me hai, unhe rakho, `ans = 8`. Bit 2: saare 4 me hai, `ans = 12`. Bit 1: 14 aur 15 me hai, unhe rakho, `ans = 14`. Bit 0: sirf 15, chhodo. 2 candidates, `2 · 1 / 2 = 1` pair: `14 1`. Aur Example 3: koi bit 2 cards share nahi karte, to koi bit kabhi nahi chuna jaata aur koi nahi nikalta, candidates saare 5 cards hain, `ans = 0`, aur ginti `5 · 4 / 2 = 10` hai. "Koi jodi kuch share nahi karti" wale case ko koi special code nahi chahiye.

Aur Example 2, `8 7 6`, jisne shortcut toda tha. Bit 3: sirf 8 me hai, to chhoot jaata hai aur saare 3 cards rehte hain. Bit 2: 7 aur 6 me hai, to `ans = 4` aur candidates 7 aur 6 hain; sabse bada card, 8, ab bahar hai. Bit 1: 7 aur 6 dono me hai, `ans = 6`. Bit 0: sirf 7, chhodo. 2 candidates, 1 pair: `6 1`. Greedy ye dekhta hi nahi ki kaunse cards bade hain. Wo dekhta hai ki kaunse bits share hote hain.

**Theek "kam se kam 2" hi kyun?** Rule ke 2 hisse hain, aur har hissa ek alag chook se bachata hai. Agar hum wo bit lete jo sirf 1 candidate me hai, to `ans` me ek aisa bit hota jo koi jodi share nahi karti, aur koi jodi us tak nahi pahunchti: Example 1 par, 17 ki wajah se bit 4 lena jawab ko kam se kam 16 bana deta, jo namumkin hai. Agar iske bajaay hum list ko phir bhi us 1 card tak chhota kar dete, to akela ek card bachta aur koi jodi nahi. To 2 se kam candidates wala bit chhoda jaata hai, aur list theek waisi rehti hai. Dono hisse ek hi vaakya se aate hain: score ek jodi ka hai, to har faisle ko kam se kam 2 cards zinda rakhne chahiye.

**Ek doosra galat raasta.** Greedy haath me aane ke baad koi pairs ko "`ans` ke barabar cards, choose 2" ki tarah ginta hai. Example 1 par 12 ke alaawa koi card 12 ke barabar nahi, to ginti 0 hai. **Lekin ye galat jawab hai!** Jawab 3 hai: 13 aur 14 me extra bits hain, aur phir bhi `13 & 14 = 1101 & 1110 = 1100 = 12`. **Seekh: sabse achhi jodi ko aise cards chahiye jinme jawab ho, jawab ke barabar nahi. Ek card ke extra bits doosra card cancel kar deta hai.**

**Teesra jaal: ginti ka size.** `c(c - 1)` lagbhag `4 · 10^10` tak pahunch sakta hai. C++ aur Java me `int c` `c * (c - 1)` ko `int` product banata hai, aur wo usse bahut pehle overflow ho jaata hai: `c = 46342` par hi. Java me ye chupchaap ghoom jaata hai; C++ me signed overflow undefined behaviour hai. To multiplication se pehle `c` 64-bit hona chahiye: C++ me `long long kept` aur Java me `long kept`.

> **Note:** Is problem me shift `1 << b` surakshit hai, kyunki `b ≤ 29` aur `1 << 29` `int` me aata hai. Ye is chapter ke 64-bit problems ka ulta hai. Niyam "hamesha `1LL` likho" nahi; niyam hai "jaano ki tumhara shift kitna door ja sakta hai". Yahan shift chhota hai aur ginti bada number hai.

**Loop kahan se shuru hota hai?** Bit 29 se, kyunki har card `2^30` se neeche hai. Hamare C++, Java aur Python references iske bajaay sabse bade card ke top bit se shuru hote hain, jo un bits ko chhod deta hai jo kisi card me nahi, aur dry run chhota rakhta hai. C++ me nonzero `mx` ka top bit `31 - __builtin_clz(mx)` hai; `__builtin_clz(0)` undefined hai, to 0 wale sabse bade card ko apna `-1` milta hai. Java me `31 - Integer.numberOfLeadingZeros(mx)` `mx = 0` ke liye apne aap `-1` hai. 29 se shuru karna bhi utna hi sahi hai.

**C++.**

```cpp
int ans = 0;
vector<int> cand = a;
long long kept = (long long)cand.size();
int mx = *max_element(a.begin(), a.end());
int top = mx > 0 ? 31 - __builtin_clz(mx) : -1;
for (int b = top; b >= 0; b--) {
    vector<int> withb;
    for (int x : cand)
        if ((x >> b) & 1) withb.push_back(x);
    if (withb.size() >= 2) {
        cand.swap(withb);
        ans |= 1 << b;   // b <= 29: an int shift is safe
    }
    kept = (long long)cand.size();
}
long long pairs = kept * (kept - 1) / 2;   // 64-bit before multiplying
```

**Java.**

```java
int ans = 0;
int[] cand = a;
int size = n;
long kept = size;
int top = 31 - Integer.numberOfLeadingZeros(mx);   // -1 when mx is 0
int[] withb = new int[n];
for (int b = top; b >= 0; b--) {
    int m = 0;
    for (int i = 0; i < size; i++)
        if (((cand[i] >> b) & 1) == 1) withb[m++] = cand[i];
    if (m >= 2) {
        int[] t = cand; cand = withb; withb = t;
        size = m;
        ans |= 1 << b;   // b <= 29: an int shift is safe
    }
    kept = size;
}
long pairs = kept * (kept - 1) / 2;   // a long before multiplying
```

Java version 2 arrays rakhta hai aur unhe swap karta hai, to loop ke andar kabhi allocate nahi karta. C++ version har baar naya `withb` banata hai; ye zyada se zyada 30 chhote vectors hain, jo sasta hai.

**Complexity ke dabbe.** Brute force `O(n^2)` hai. Sorting values ko order me deta hai, par humne dekha ki values ka order unke AND ke baare me kam batata hai. Hume cards par passes ki ek fixed ginti chahiye: 30 bits, har ek `O(n)` ka pass, to `O(30 · n)`, limits par lagbhag `6 · 10^6` steps. Hum `O(n)` se behtar nahi kar sakte, kyunki har card maayne rakh sakta hai.

## Code likho

Agar candidate list aur 2 baatein saaf hain, to code chhota hai. Pehle sanity checks:

- Kya loop top bit se neeche bit 0 tak jaata hai, upar nahi?
- Kya bit tabhi liya jaata hai jab **kam se kam 2** candidates me ho?
- Jab bit nahi liya jaata, kya candidate list bina badlaav ke rehti hai?
- Kya ginti aakhri candidates par `c(c - 1)/2` hai, `ans` ke barabar cards par nahi?
- Kya multiplication se pehle `c` 64-bit hai?
- Kya saare-zero input chalta hai (`top = -1`, koi loop nahi, jawab `0` aur `n(n - 1)/2`)?

**Ise brute force se jaancho.** All-pairs brute force kuch sau cards ke liye perfect checker hai: ye dono numbers seedhe definition se nikaalta hai. Random cards shayad hi barabar hote hain, to ginti aksar 1 hoti hai, jo ginti ke bugs chhupa deti hai. Isliye tests me kam alag values (bahut se duplicates), ghane upar ke bits wale cards, har ek me 1 bit wale cards, aur saare-barabar cards bhi hain. `int` ginti ko jaan-boojh kar ek bada test chahiye: sirf 46341 se zyada cards ki candidate list hi use overflow karti hai.

**Galat hone par int ginti kaisi dikhti hai.** `2 · 10^5` cards lo jo saare 0 hain. Jawab `0 19999900000` hai. Java me `int pairs = size * (size - 1) / 2` `int` me `200000 · 199999 = 39999800000` guna karta hai, jo ghoom kar `1345094336` ban jaata hai, aur use aadha karta hai: program `0 672547168` print karta hai. Na kuch crash hota hai na koi chetaavni aati hai.

[[code-tabs]]

C++ aur Java code step-ba-step milte hain: cards padho, top bit dhoondho, phir upar se har bit ke liye candidates chhaano, jab kam se kam 2 me ho tab bit lo, aur ant me candidates ke pairs 64 bits me gino. Python wahi list comprehensions ke saath karta hai. C version bit 29 se shuru hota hai aur Java ki tarah 2 arrays swap karta hai. JavaScript me cards `2^30` se neeche hain, to uske 32-bit bitwise operators un par surakshit hain, aur ginti zyada se zyada lagbhag `2 · 10^10` hai, `2^53` se neeche, to seedha `Number` use exact rakhta hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain. Hum upar se har bit dekhte hain: kitne candidates me wo hai, ab tak ka jawab, aur jo candidates rehte hain.

[[visual:best-and-dry-run]]

Bit 4 sirf 1 card me hai, to chhoot jaata hai. Bit 3 4 cards me hai, to jawab 8 banta hai aur candidates 12, 9, 14, 13 hain. Bit 2 unme se 3 me hai: jawab 12 banta hai aur 12, 14, 13 rehte hain. Bits 1 aur 0 har ek 1 candidate me hain, to chhoot jaate hain. 3 candidates `3 · 2 / 2 = 3` pairs dete hain.

**Time complexity:** zyada se zyada 30 passes, har ek maujooda candidates par, to `O(30 · n)`. `n = 2 · 10^5` ke liye ye lagbhag `6 · 10^6` seedhe steps hain, brute force ke lagbhag `2 · 10^10` pairs ke muqaable.

**Space complexity:** candidate list ke liye `O(n)` (Java aur C me 2 arrays).

Example 4, `7 7 7 7`, par ek jhatpat haath ki jaanch: bits 2, 1 aur 0 saare 4 cards me hain, to har ek liya jaata hai aur koi nahi nikalta. Jawab 7 hai, candidates saare 4 cards hain, aur ginti `4 · 3 / 2 = 6` hai. Barabar cards wo case hai jahan ginti sabse badi hai, aur ye wahi case bhi hai jo sirf alag values ginne wala hal galat karega: wo 1 value dekhega aur 0 pairs print karega.

Dilchasp observations:

- **Ek upar ka bit saare neeche ke bits ko milaakar hara deta hai.** Yahi ek baat greedy ko surakshit banati hai: hume kabhi neeche ke bits ke liye upar ka bit chhodna nahi padta.
- **Greedy jawab aur proof ek saath banata hai.** Har step kehta hai "sabse achhi jodi inhi cards se aani chahiye".
- **Ginti muft me milti hai.** Aakhri candidates theek wo cards hain jinme jawab hai, aur unki har jodi barabar hai.
- **"Rakhna" "barabar hona" nahi hai.** Card me extra bits ho sakte hain aur wo phir bhi sabse achhi jodi ka hissa ho sakta hai.
- **Value ka order AND ka order nahi.** Sabse badi values sabse kharaab partners ho sakti hain.
- **Candidate list sirf sikudti hai.** Jo card nikalta hai wo kabhi wapas nahi aata, aur har bit ek baar tay hota hai, isiliye cards par 30 passes kaafi hain.

Humne kaise test kiya:

- All-pairs brute force ne har chhota test jaancha.
- Example 2 aur trap tests, jahan 2 sabse bade cards kuch share nahi karte, "2 sabse bade" shortcut pakadte hain.
- Example 1 aur ghane upar ke bits wale tests, jahan sabse achhi jodiyon me extra bits hain, sirf barabar cards ginna pakadte hain.
- `2 · 10^5` cards wale saare-barabar aur saare-zero inputs `2 · 10^10` ke paas ki ginti dete hain aur `int` ginti pakadte hain.
- Har ek me 1 bit wale cards, aur aise inputs jahan koi 2 cards bit share nahi karte, jawab 0 ko har pair gin kar jaanchte hain.
- `2 · 10^5` cards `O(n^2)` brute force pakadte hain, jo limit ka 6 guna se zyada leta hai.

Aam galtiyan:

- 2 sabse badi values ka AND lena.
- Bit lena jab sirf 1 candidate me ho.
- Bit chhodne par cards hataana.
- Sirf jawab ke barabar cards ginna.
- `c(c - 1)/2` ko `int` me nikaalna.
- Jab har card 0 ho tab `__builtin_clz(0)` call karna.

Is chapter ke related problems: `common-feature-flags` (saare cards par AND aur OR, aur per-bit gintiyan), `highest-bit-of-ids` (top bit, jo yahan loop shuru karne me kaam aata hai) aur `thrice-seen-but-one` (ek aur problem jo ek baar me 1 bit column dekh kar hal hota hai).

Interview follow-ups:

- **2 ki jagah `k` cards ka sabse bada AND kya hai?** Wahi greedy, 2 ki jagah "kam se kam `k` candidates" ke saath; ginti `C(c, k)` ban jaati hai.
- **Ek jodi ka sabse bada OR kya hai?** Alag problem: OR chhaanta nahi, aur upar se greedy itni aasaani se nahi chalta. `2^20` se neeche ki values ke saath "best superset" table use kar sakte ho; aam taur par ye AND se kahin mushkil hai.
- **Ek jodi ka sabse bada XOR kya hai?** Cards ka binary trie use karo aur har card ke liye neeche chalo, jab ho sake ulta bit chunte hue: `O(30 · n)`.
- **Agar cards 64-bit hon to?** 64 bits par loop chalao aur jawab ke liye `1LL << b` (C++) ya `1L << b` (Java) use karo; ginti ka proof nahi badalta.
- **Agar 1 sabse achhi jodi ki positions bhi chahiye to?** Candidate list me cards ke saath positions bhi rakho, aur bache pehle 2 print karo.

**Revision card:** bit 29 se neeche, agar kam se kam 2 candidates me bit `b` hai, to use set karo aur sirf unhe rakho; aakhri candidates wo cards hain jinme jawab hai; unki har jodi theek jawab score karti hai; 64 bits me `c(c - 1)/2` gino; kabhi 2 sabse badi values nahi, kabhi sirf barabar cards nahi.

**Jab jodi ka score bits se bana ho, to bits upar se tay karo: sirf wo cards rakho jo ab bhi best tak pahunch sakte hain, aur jo cards bachte hain wo jawab bhi batate hain aur ye bhi ki kitne pairs us tak pahunchte hain.**

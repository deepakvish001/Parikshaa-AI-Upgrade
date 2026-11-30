## Samasya

**`n` dino ke profits `p[1..n]` diye hain (kuch negative ho sakte hain), aur ek length `k`. `k` lagaatar dino ka sabse bada total dhoondho, aur wo din jis par wo daur shuru hota hai. Tie par sabse pehla shuruaati din print karo.**

```
Input:
7 3
-1 4 -2 3 6 -5 2

Output:
7 3
```

3 dino ke 5 daur hain: din 1 se 3, 2 se 4, 3 se 5, 4 se 6 aur 5 se 7. Unke total 1, 5, 7, 4 aur 3 hain. Sabse bada din 3 se 5 hai: `-2 + 3 + 6 = 7`. To hum total 7 aur shuruaati din 3 print karte hain.

## Samasya samjho

Turant code par mat koodo. Pehle pakka karte hain ki "daur" kya hai aur kitne hain.

Daur **theek `k` lagaatar din** hai. Agar wo din `s` par shuru hota hai, to `s, s + 1, ..., s + k - 1` ko dhakta hai. Uska aakhri din `s + k - 1` hai, aur wo din maujood hona chahiye, to `s + k - 1 ≤ n`, yaani `s ≤ n - k + 1`. To shuruaati din **`1, 2, ..., n - k + 1`** hain, aur **`n - k + 1` daur** hain. `n = 7` aur `k = 3` ke saath ye 5 hai, jaise example me.

Ek chhote case par phir se gino, kyunki off-by-one galtiyan yahin paida hoti hain. `n = 4` aur `k = 4` ke saath 1 daur hai, poori list: `4 - 4 + 1 = 1`. `k = 1` ke saath `n` daur hain, har din ka 1. Formula ke dono sire sahi nikle.

Ab wo details jo output tay karti hain:

- **Profits negative ho sakte hain.** Bure mahine me har daur nuksaan me ho sakta hai. Tab jawab ek negative total hai, sabse kam bura. Wo apne aap "0" kabhi nahi hota.
- **Tie sabse pehle shuruaat ko jaata hai.** Agar 2 daur ka sabse bada total same hai, to jo pehle shuru hota hai wo jeet ta hai.
- **Din 1 se gine jaate hain.** Jo shuruaati din hum print karte hain wo 1-based hai, chahe code ke andar array 0-based ho.
- **Hum 2 numbers print karte hain:** total, phir shuruaati din.

Hal ka dhaancha, hal jaanne se pehle:

```
read p -> for every start s: total of days s..s+k-1 -> keep the largest (earliest on ties) -> print total and s
```

> **Note:** Code se pehle, jin cheezon par loop chalaoge unhe 2 chhote cases par gino, yahan `k = 1` aur `k = n` ke daur. Agar formula `n` aur 1 deta hai, to loop ki seemaayein shayad sahi hain. Agar nahi, to tumne bug likhne se pehle hi pakad liya.

### Input ke baare me sawaal

- Kitne din? **1 se 2 · 10^5 tak.**
- Daur kitna lamba? **1 se `n` tak.** `k = n` allowed hai, aur tab theek 1 daur hai.
- Ek profit kitna bada? **-10^9 se 10^9 tak.** Negative, zero aur positive sab allowed hain.
- Ek total kitna bada ho sakta hai? **Size me `k · 10^9 = 2 · 10^14` tak.** Iske liye 64-bit type chahiye: C++ me `long long`, Java me `long`. 10^9 ke 3 din bhi 3 · 10^9 banate hain, jo `int` se zyada hai.

### Output ke baare me sawaal

- Kya hamesha jawab hai? **Haan.** Kyunki `k ≤ n`, kam se kam 1 daur maujood hai.
- Kya jawab negative ho sakta hai? **Haan,** jab har daur nuksaan me ho.
- Kya kai output sahi ho sakte hain? **Nahi.** Tie ka niyam shuruaati din tay karta hai.

Chhote sawaal, par har ek code badalta hai: 64-bit type, best ki shuruaati value, loop ki seemaayein aur comparison.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `n = 7, k = 3`, profits `-1 4 -2 3 6 -5 2` → `7 3`.

**Kyun ye example?** Isme faayde aur nuksaan mile hue hain, sabse accha daur beech me hai, aur ye itna chhota hai ki dimaag me ho jaaye. Isme 5 daur hain, pattern dekhne ke liye kaafi.

**Example 2:** `n = 5, k = 2`, profits `-8 -3 -6 -2 -9` → `-8 3`.

**Kyun ye example?** Har din nuksaan hai. Daur ke total -11, -9, -8 aur -11 hain. Jawab -8 hai, ek negative number. Jo hal apna best 0 se shuru karta hai wo yahan `0 1` print karta hai, aisa total jo kisi daur ka nahi.

**Example 3:** `n = 6, k = 2`, profits `3 1 2 2 0 4` → `4 1`.

**Kyun ye example?** 3 daur 4 par tie hain: din 1 se 2, 3 se 4, aur 5 se 6. Niyam kehta hai sabse pehla jeet ta hai, to shuruaat 1 hai. Ye aakhri daur, din 5 se 6, bhi check karta hai, jahan galat seema wala loop kabhi nahi pahunchta.

Chalo Example 1 par index 0 se shuru karte hain aur har daur haath se jodte hain:

- `s = 1`: din 1 se 3, `-1 + 4 + (-2) = 1`.
- `s = 2`: din 2 se 4, `4 + (-2) + 3 = 5`.
- `s = 3`: din 3 se 5, `-2 + 3 + 6 = 7`.
- `s = 4`: din 4 se 6, `3 + 6 + (-5) = 4`.
- `s = 5`: din 5 se 7, `6 + (-5) + 2 = 3`.

Sabse bada 7 hai, `s = 3` par. Yahi shabdon me brute force hai: har shuruaat aazmao, `k` din jodo, best rakho.

Observations:

- **`n - k + 1` daur hain,** aur sab dekhne padenge, kyunki sabse accha kahin bhi ho sakta hai.
- **Daur ka total ek range sum hai:** `p[s..s + k - 1]` ka jod. Is chapter me theek iske liye ek auzaar hai.
- **2 padosi daur `k - 1` din share karte hain.** Din 1 se 3 aur 2 se 4 din 2 aur 3 share karte hain. Unhe phir jodna bekaar mehnat hai.
- **Best ek asli daur se shuru hona chahiye,** 0 se nahi, kyunki har total negative ho sakta hai.

### Brute force

Seedha tareeka har daur ko shuru se jodta hai.

```
best = total of days 1..k, start = 1
for s = 2 to n - k + 1:
    total = 0
    for j = s to s + k - 1:
        total = total + p[j]
    if total > best: best = total, start = s
print best, start
```

Ye saaf sahi hai: ye har daur check karta hai, aur `>` use karta hai taaki barabar total wala baad ka daur pehle wale ko na hataye.

Ye kitna dheema hai? Ye `n - k + 1` daur karta hai, har ek me `k` jod, to `(n - k + 1) · k` jod. Ye guna `k` par nirbhar hai. `k = 1` par ye `n` hai, bahut chhota. `k = n` par bhi `n` hai, `n` dino ka 1 daur. Sabse bura beech me hai, lagbhag `k = n / 2` par: tab ye lagbhag `(n / 2) · (n / 2) = n^2 / 4` hai. `n = 2 · 10^5` par ye **10^10 jod** hain. Tez C++ ko bhi iske liye kai second chahiye, aur limit 1 second hai. Hamare tests theek yahi case use karte hain, `k` lagbhag `n / 2`, to brute force wahan sach me fail hota hai. Chhote tests par ye accha checker hai, aur yahi hamara `brute.py` hai.

> **Note:** Jab cost `(n - k + 1) · k` jaisa guna ho, to sirf `k = 1` aur `k = n` test mat karo. Guna beech me sabse bada hai. Jo dheema hal dono siron par theek lagta hai, wo `k = n / 2` par phir bhi time out ho sakta hai.

### Optimal

Barbaadi ye hai ki hum wahi din baar-baar jodte hain. **Prefix sum** ise hata deta hai. Maano

```
pre[0] = 0
pre[i] = pre[i - 1] + p[i]      // pre[i] = p[1] + p[2] + ... + p[i]
```

Tab din `l` se `r` ka jod `pre[r] - pre[l - 1]` hai: `pre[r]` din 1 se `r` jodta hai, aur `pre[l - 1]` ghataane se din 1 se `l - 1` hat jaate hain. Jo bacha wo din `l` se `r` hai.

Daur ke liye `l = s` aur `r = s + k - 1`. To:

```
total(s) = pre[s + k - 1] - pre[s - 1]
```

Har daur ke liye 1 ghataav, `pre` banane ke 1 pass ke baad.

Chalo indices ek jaane-pehchaane case par check karte hain. Example 1 me din 3 se 5: `s = 3`, `k = 3`, to `pre[5] - pre[2]`. `pre[5]` din 1 se 5 hai, `pre[2]` din 1 aur 2. Farq din 3, 4 aur 5 hai. Sahi. Aam chook hai `pre[s + k] - pre[s]`, jo din `s + 1` se `s + k` hai: wahi length, par 1 din khiska hua. Test "kya daur ka pehla din andar hai?" ise pakadta hai: `pre[s - 1]` din `s` se theek pehle rukta hai, to din `s` andar rehta hai.

Chalo Example 1 chalaate hain. Profits `-1 4 -2 3 6 -5 2` hain, to prefix sums ye hain:

```
i:      0   1   2   3   4   5   6   7
pre[i]: 0  -1   3   1   4  10   5   7
```

- `s = 1`: `pre[3] - pre[0] = 1 - 0 = 1`. Ab tak best: 1, shuruaat 1.
- `s = 2`: `pre[4] - pre[1] = 4 - (-1) = 5`. Bada, to best 5, shuruaat 2.
- `s = 3`: `pre[5] - pre[2] = 10 - 3 = 7`. Bada, to best 7, shuruaat 3.
- `s = 4`: `pre[6] - pre[3] = 5 - 1 = 4`. Bada nahi.
- `s = 5`: `pre[7] - pre[4] = 7 - 4 = 3`. Bada nahi.

Hum `7 3` print karte hain. Total 1, 5, 7, 4, 3 wahi hain jo haath se aaye, jo formula ka accha self-check hai.

Example 3 tie ka niyam kaam karte dikhata hai. `3 1 2 2 0 4` ke prefix sums `0 3 4 6 8 8 12` hain. Daur `pre[2] - pre[0] = 4`, `pre[3] - pre[1] = 3`, `pre[4] - pre[2] = 4`, `pre[5] - pre[3] = 2` aur `pre[6] - pre[4] = 4` hain. Pehla 4 best banta hai. Baad ke 4 **bade** nahi, sirf barabar hain, to wo use nahi hataate. Hum `4 1` print karte hain.

**Ye sahi kyun hai?** 1 se `n - k + 1` tak har `s` ke liye, `pre[s + k - 1] - pre[s - 1]` range sum ke niyam se theek din `s` se `s + k - 1` ka jod hai. Loop har valid `s` par ek baar jaata hai. `best` hamesha ab tak dekha sabse bada total rakhta hai, aur kyunki wo sirf strictly bade total par badalta hai, `start` us total wala sabse pehla shuruaati din hai. Aakhri `s` ke baad yahi jawab hai.

Ab lalchaane wale galat raaste.

Pehla hai `best = 0` se shuru karna. Kai "maximum dhoondho" loops 0 se shuru hote hain, aur yahan ye natural lagta hai: "0 ka profit to kam se kam hoga". Example 1 par ye phir bhi `7 3` print karta hai. **Lekin ye galat jawab hai!** Example 2 par koi daur 0 tak nahi pahunchta, to `best` kabhi nahi badalta, aur program `0 1` print karta hai. Kisi daur ka total 0 nahi. Seekh: maximum ki shuruaati value aisi honi chahiye jo sach me maujood ho, jaise pehla daur, ya har mumkin total se neeche ki value. Jab profits negative ho sakte hain, 0 dono me se kuch nahi.

Doosra galat raasta loop ki seema hai. 0-based code me daur `0, 1, ..., n - k` par shuru hote hain. `for (s = 0; s < n - k; s++)` likhna 1 pehle ruk jaata hai aur aakhri din par khatam hone wala daur kabhi nahi aazmata. `k = 2` ke saath `1 1 1 1 9` par sabse accha aakhri daur hai, din 4 aur 5, 10 ke saath. Chhota loop uski jagah 2 print karta hai. Aur `k = n` ke saath loop `s < 0` kabhi chalta hi nahi, to program wahi print karta hai jisse `best` shuru hua tha. Ilaaj hai 0-based code me `s <= n - k`, ya 1-based code me `s <= n - k + 1`. `k = n` se check karo: theek 1 daur hona chahiye.

> **Note:** `n` items me length `k` ki window ke liye aakhri shuruaat `n - k` (0-based) ya `n - k + 1` (1-based) hai. `k = n` ke saath zor se bolo: akeli shuruaat pehla item hai. Agar tumhara loop use chhodta hai, to seema 1 se galat hai.

Teesra galat raasta `>` ki jagah `>=` hai. Ye maasoom lagta hai, kyunki dono sabse bada total dhoondhte hain. Par `>=` barabar total wale baad ke daur ko jagah lene deta hai, to Example 3 par ye `4 5` print karta hai. Statement sabse pehla maangta hai. Jab problem me tie ka niyam ho, comparison operator jawab ka hissa hai.

Ek aur O(n) tareeka bhi hai: **sliding window**. Abhi ke daur ka total rakho; `s` se `s + 1` jaane ke liye din `s + k` jodo aur din `s` ghatao. Isme array nahi chahiye, sirf 1 running total, aur jawab wahi aate hain. Prefix sum wala version is chapter ka sabak hai, aur uska ek faayda hai: `pre` ban jaane ke baad tum kisi bhi daur ka, kisi bhi length ka, total O(1) me pooch sakte ho. Sliding window sirf aage badhta hai, 1 tay `k` ke saath.

**C++: `long long` me prefix sums, 1-based din.**

```cpp
vector<long long> pre(n + 1, 0);
for (int i = 1; i <= n; i++) pre[i] = pre[i - 1] + p[i];
long long best = pre[k] - pre[0];
int start = 1;
for (int s = 2; s <= n - k + 1; s++) {
    long long total = pre[s + k - 1] - pre[s - 1];
    if (total > best) { best = total; start = s; }
}
cout << best << " " << start << "\n";
```

Array `pre` me `n + 1` dabbe hain, `pre[0]` se `pre[n]` tak, to `s = n - k + 1` ke saath `pre[s + k - 1]` `pre[n]` hai, aakhri dabba. Kuch bhi range se bahar nahi jaata.

**Java: wahi, `long` ke saath.**

```java
long[] pre = new long[n + 1];
for (int i = 1; i <= n; i++) pre[i] = pre[i - 1] + p[i];
long best = pre[k] - pre[0];
int start = 1;
for (int s = 2; s <= n - k + 1; s++) {
    long total = pre[s + k - 1] - pre[s - 1];
    if (total > best) { best = total; start = s; }
}
System.out.println(best + " " + start);
```

Java me naya `long[]` 0 se bhara hota hai, to `pre[0] = 0` ke liye extra line nahi chahiye. Profits `in.nextLong()` se padho, ya kam se kam `long[]` me rakho, taaki jod 64 bits me ho.

## Code likho

Agar example aur formula saaf hain, to ye hissa chhota hai. Pehle sanity checks:

- Kya `pre` 64-bit hai, `n + 1` dabbon aur `pre[0] = 0` ke saath?
- Kya daur ka total `pre[s + k - 1] - pre[s - 1]` hai, aur kya usme din `s` shaamil hai?
- Kya loop `s = n - k + 1` tak pahunchta hai, din `n` par khatam hone wala daur?
- Kya `best` pehle daur se shuru hota hai, 0 se nahi?
- Kya comparison `>` hai, taaki tie par sabse pehli shuruaat rahe?
- Kya print hua shuruaati din 1-based hai?

[[code-tabs]]

Saare 5 programs `pre` 1 pass me banate hain, pehle daur ko best maante hain, phir har doosri shuruaat 1 ghataav se aazmate hain aur best ko sirf strictly bade total par badalte hain. C++, Java aur C 64-bit integers use karte hain. JavaScript ke numbers 2^53 tak exact hain, lagbhag 9 · 10^15, to 2 · 10^14 ke total safe hain. Java input `In` reader se padhta hai, kyunki 2 · 10^5 numbers `Scanner` se dheeme padhte.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur dekhte hain kaise har daur 1 ghataav ban jaata hai.

[[visual:stretch-dry-run]]

Prefix sums `0 -1 3 1 4 10 5 7` hain. Pehla daur 1 deta hai, doosra 5, teesra 7, aur aakhri 2 daur 4 aur 3. Best 7 rehta hai, din 3 se shuru.

**Time complexity:** O(n). `pre` banana `n` jod ka 1 pass hai, aur loop `n - k + 1` ghataav karta hai. `n = 2 · 10^5` par ye lagbhag 4 · 10^5 kadam hain, jabki `k = n / 2` par brute force ke 10^10.

**Space complexity:** prefix array ke liye O(n). Sliding window version ko sirf O(1) chahiye.

Dilchasp observations:

- **Tay length ki window ek range sum hai.** `pre[s + k - 1] - pre[s - 1]` k jod ko 1 ghataav bana deta hai.
- **Brute force beech me sabse dheema hai.** `(n - k + 1) · k` `k = n / 2` ke paas sabse bada hai, to tests ko wahin dabaana chahiye.
- **Maximum ki shuruaati value asli honi chahiye.** Negative values ke saath 0 ek nakli total hai.
- **Tie ka niyam operator me rehta hai.** `>` pehla rakhta hai, `>=` aakhri.
- **`k = n` seema ka test hai.** Agar theek 1 daur nahi, to loop galat hai.

Humne kaise test kiya:

- Brute force, jo har daur jodta hai, ne har chhota test check kiya.
- Jin tests me har din nuksaan hai, wo `best = 0` ko pakadte hain.
- Jin tests me aakhri daur akela sabse accha hai, aur `k = n` wale tests, 1 pehle rukne wale loop ko pakadte hain.
- Jin tests me saare din 0 hain, ya ek chhota block dohraata hai, unme kai ties hain aur wo `>=` ko pakadte hain.
- `n = 2 · 10^5` aur `k` lagbhag `n / 2` wale tests brute force se lagbhag 10^10 jod karwaate hain.
- Jin tests me `k · 10^9` 2^31 se upar hai, wo 32-bit total ko pakadte hain.

Aam galtiyan:

- Best ko 0 se shuru karna.
- 1-based code me `pre[s + k] - pre[s]` use karna, jo daur ko 1 din khiska deta hai.
- 1-based code me loop `n - k` par, ya 0-based code me `n - k - 1` par rokna.
- `>=` use karna aur tie par aakhri shuruaat print karna.
- 0-based shuruaati din print karna.
- `pre` ko `int` me rakhna.

Is chapter ke related problems: `rainfall-range-totals` (kai queries ke liye seedha range sum `pre[r] - pre[l - 1]`), `average-target-check` (wahi windows, ek target average se compare), aur `circular-track-sums` (windows jo ant se shuruaat tak ghoom jaati hain).

Interview follow-ups:

- **Agar `k` har sawaal me badle?** `pre` ek baar banao. Har `k` phir apne `n - k + 1` daur scan karne me O(n) leta hai, aur koi akela daur O(1).
- **Agar daur kam se kam `k` ki koi bhi length ho sakta hai?** Tay ant `r` ke liye sabse acchi shuruaat wo hai jiska `pre[l - 1]` sabse chhota ho, `l - 1 ≤ r - k` me se. Jaise `r` badhta hai, `pre` ka running minimum rakho, aur poori problem phir bhi O(n) hai.
- **Agar dukaan ke din ek gol ghere me hon, to daur aakhri din se din 1 tak ghoom sake?** List ko khud ke saath jodo, ya ghoome hue hisse ke liye `pre[n]` use karo. Yahi `circular-track-sums` hai.
- **Agar kam se kam `k` dino ka sabse accha average chahiye?** Iske liye jawab par binary search chahiye, upar wale prefix-minimum idea ke saath, jo course me aage aata hai.
- **Agar memory tight ho?** Sliding window use karo: 1 running total, naya din jodo, jaane wala din ghatao.

**Revision card:** `pre[0] = 0`, `pre[i] = pre[i - 1] + p[i]`; daur `s..s + k - 1` = `pre[s + k - 1] - pre[s - 1]`; `s` 1 se `n - k + 1` tak; best pehle daur se shuru; sirf `>` par badlo; O(n), 64-bit.

**Har tay length ki window bhes badla hua range sum hai: prefix sums ek baar banao, seemaayein `k = 1` aur `k = n` se check karo, aur tie ka niyam operator ko uthane do.**

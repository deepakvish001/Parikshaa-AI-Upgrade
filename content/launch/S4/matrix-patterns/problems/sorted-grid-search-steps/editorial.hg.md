## Samasya

**`n` shelves aur `m` slots wale rack me numbers hain jo row me (baayein se daayein) ya column me (upar se neeche) kabhi kam nahi hote. Har request `x` ke liye top-right corner se chaal chalo (barabar par ruko, bade par baayein, chhote par neeche) aur batao wo kahan rukti hai, ya `NOT FOUND` agar wo rack chhod de.**

```
Input:
4 5
1 2 4 4 9
2 4 4 6 10
3 5 7 8 12
6 7 8 10 14
2
4 11

Output:
1 4
NOT FOUND
```

4 ke liye chaal 9 se shuru hoti hai (shelf 1, slot 5). 9 4 se bada hai, to wo baayein slot 4 par jaati hai, jisme 4 hai: wo `1 4` par rukti hai. 11 ke liye wo 9 aur 10 se milti hai (chhote, do baar neeche), phir 12 (bada, baayein), phir 8 aur 10 (chhote, do baar neeche), aur rack ke neeche se bahar nikal jaati hai: `NOT FOUND`.

## Samasya samjho

Turant code par mat koodo. Pehle input ka dhaancha aur chaal ke niyam dheere se padhte hain, kyunki chaal sawaal ka hissa hai, sirf ek auzaar nahi.

Input ek grid hai jisme `n` rows aur `m` columns hain, phir `q`, phir 1 line par `q` requests. Grid ka ek khaas dhaancha hai: **har row baayein se daayein sorted hai, aur har column upar se neeche sorted hai**, dono non-decreasing. Barabar padosi allowed hain. Sample dekho: row 1 `1 2 4 4 9` hai (4 do baar), aur column 3 `4 4 7 8` hai (phir se 4 do baar).

Output har request ki 1 line hai: 2 numbers (shelf, slot, dono 1 se) ya text `NOT FOUND`.

Statement chaal ko itna saaf kyun likhta hai? Kyunki wahi `x` kai cartons me ho sakta hai. Sample me 4 `1 3`, `1 4`, `2 2` aur `2 3` par hai. Agar sawaal hota "`x` wala koi bhi cell print karo", to 4 sahi jawab hote aur checker ko chalaak hona padta. Iski jagah statement chaal tay kar deta hai, to jawab hai **wo cell jahan theek yahi chaal rukti hai**. 4 ke liye sirf `1 4` sahi hai.

Hal ka dhaancha, hal jaanne se pehle:

```
read grid -> for each x: r = 0, c = m - 1 -> while inside: equal? stop. larger? c--. smaller? r++ -> print r + 1, c + 1 or NOT FOUND
```

> **Note:** Jab problem ek process tay kare ("aise chalo"), to tumhara output theek usi process se match hona chahiye, chahe koi doosra tareeka bhi `x` dhoondh le. "Koi bhi copy dhoondho" wala sahi jawab yahan phir bhi galat ho sakta hai.

### Input ke baare me sawaal

- Grid kitna bada hai? **Zyada se zyada 10^5 cells,** aur `n` aur `m` dono zyada se zyada 1000. To ye 1000 ki 1 row ho sakti hai, 1 column ki 1000 rows, ya lagbhag 316 by 316.
- Kitni requests? **10^5 tak.** Yahi number speed tay karta hai.
- Numbers kitne bade? **0 se 10^9 tak.** Ye 32-bit `int` me aa jaate hain, par kuch joda nahi jaata, to overflow ki chinta nahi. Hamara code `long long` / `long` sirf safety ke liye use karta hai.
- Kya numbers dohra sakte hain? **Haan,** rows me bhi aur columns me bhi. Chaal ke niyam ka poora matlab yahi hai.

### Output ke baare me sawaal

- Kya har request ka 1 jawab hai? **Haan:** ya to wo cell jahan chaal rukti hai, ya `NOT FOUND`.
- Kya jawab unique hai? **Haan.** Chaal me koi chunaav nahi, to wo hamesha usi jagah khatam hoti hai.
- Kya shelves aur slots 1 se print hote hain? **Haan.** Code ke andar hum 0-based `r` aur `c` use karte hain aur `r + 1` aur `c + 1` print karte hain.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** upar wala sample rack, requests `4 11` → `1 4`, `NOT FOUND`.

**Kyun ye example?** Isme ek dohraaya number hai (4 cells me 4) aur ek gayab number (11) jo rack chhodne se pehle chaal ko kai baar mudwaata hai. Ye dono tarah ke kadam aur dono ant dikhata hai.

**Example 2:** rack `2 2 2 / 2 2 5 / 2 5 5`, requests `2 5 1 6` → `1 3`, `2 3`, `NOT FOUND`, `NOT FOUND`.

**Kyun ye example?** 2 khud corner hai, to chaal turant ruk jaati hai. 1 sabse chhota hai, to chaal **baayein** taraf se nikalti hai. 6 sabse bada hai, to wo **neeche** se nikalti hai. Dono raaston par `NOT FOUND` print hona chahiye.

**Example 3:** 1 shelf `1 3 3 3 7`, requests `3 7 4` → `1 4`, `1 5`, `NOT FOUND`.

**Kyun ye example?** 3 slots 2, 3 aur 4 me hai. `lower_bound` wala binary search slot 2 dhoondhta hai, par chaal daayein se aati hai aur pehle slot 4 se milti hai. Ye ek test chaal ko row search se alag kar deta hai.

Chalo Example 1 ko `x = 11` ke liye haath se chalaate hain, code ke andar index 0 se shuru karke (shelf 1 `r = 0` hai, slot 5 `c = 4` hai):

- `r = 0, c = 4`: 9. 11 se chhota, to `r = 1`.
- `r = 1, c = 4`: 10. Chhota, to `r = 2`.
- `r = 2, c = 4`: 12. Bada, to `c = 3`.
- `r = 2, c = 3`: 8. Chhota, to `r = 3`.
- `r = 3, c = 3`: 10. Chhota, to `r = 4`.
- `r = 4` koi shelf nahi (4 hain, indices 0 se 3). Chaal rack chhod gayi: `NOT FOUND`.

20 me se 6 cells dekhe. Kya 11 sach me gayab hai? Aankh se scan karo: kahin 11 nahi. Chaal sahi thi, aur usne rack ka zyada hissa kabhi dekha hi nahi.

Observations:

- **Top-right corner par 2 kadam ulti dishaon me jaate hain.** Baayein number ko chhota ya barabar karta hai; neeche bada ya barabar. To `x` se ek comparison batata hai ki kaunsa raasta kaam ka hai.
- **"Bada" poora column hata deta hai.** Agar `a[r][c] > x`, to column `c` me uske neeche har cell kam se kam `a[r][c]` hai, to `x` se bhi bada. Column `c` (row `r` se neeche) me `x` nahi ho sakta.
- **"Chhota" poori row hata deta hai.** Agar `a[r][c] < x`, to row `r` me uske baayein har cell zyada se zyada `a[r][c]` hai, to `x` se bhi chhota. Row `r` (column `c` se baayein) me `x` nahi ho sakta.
- **Har kadam ek row ya ek column hataata hai,** to zyada se zyada `n + m` kadam hain.

### Brute force

Seedha tareeka order ko andekha karta hai: har cell dekho.

```
for each x:
    for r = 0 to n - 1:
        for c = m - 1 down to 0:
            if a[r][c] == x: answer = (r + 1, c + 1), stop both loops
    if nothing found: NOT FOUND
```

Scan ka kram dekho: rows upar se, har row **daayein** se. Ye kram wahi cell dhoondhta hai jo chaal (kyun, ye hum Optimal hisse me saabit karte hain). To ye brute force sahi hai, aur yahi hamara `brute.py` hai.

Ye kitna dheema hai? Sabse bure case me ye har request ke liye saare `n · m` cells padhta hai: 10^5 requests me se har ek ke liye 10^5 cells, yaani **10^10 checks**. Tez language bhi lagbhag 10^9 seedhe checks per second karti hai, to ye lagbhag 10 seconds hai, 1 second ki limit ke saamne. Ye theek tab sabse dheema hai jab `x` gayab ho ya sirf neeche ki rows me ho, aur hamare tests aise numbers baar-baar maangte hain.

> **Note:** "1 tay grid par kai queries" ek ishaara hai. Cost (har query ki cost) × q hai, to har query ki `n · m` cost lagbhag kabhi theek nahi. Har query ke liye `n + m` ya `log` jaisi cost dhoondho.

### Optimal

Statement wali chaal khud hi tez tareeka hai. Hume bas us par bharosa karna hai aur dhyaan se code karna hai.

Ye sahi kyun hai? Rack ke us hisse ke baare me socho jisme ab bhi `x` ho sakta hai. Shuru me wo poora rack hai, aur hum uske top-right corner par khade hain. Har kadam ye baat sach rakhta hai:

- Agar `a[r][c] == x`, to mil gaya.
- Agar `a[r][c] > x`, to column `c` me row `r` ya uske neeche har cell kam se kam `a[r][c]` hai, to `x` se bada. Wo column hatao: `c--`. Hum phir bache hue hisse ke top-right corner par hain.
- Agar `a[r][c] < x`, to row `r` me column `c` ya uske baayein har cell zyada se zyada `a[r][c]` hai, to `x` se chhota. Wo row hatao: `r++`. Phir se bache hue hisse ke top-right corner par.

Agar bacha hua hissa khaali ho jaaye (`r == n` ya `c == -1`), to `x` usme kabhi tha hi nahi, to `NOT FOUND` sach hai.

Chaal `x` ki kaunsi copy par rukti hai? Chaal row `r` se neeche tabhi jaati hai jab row `r` me `c` ke baayein koi `x` na ho, aur `c` ke daayein wale cells isliye hate kyunki wo `x` se bade hain. To wo kabhi aisi row nahi chhodti jisme `x` ho. Pehli row me (upar se) jisme `x` hai, wo bade numbers par baayein chalti hai aur daayein se pehle mile `x` par rukti hai. **Chaal `x` wali pehli row ke sabse daayein `x` par rukti hai.** Isi liye upar wala brute force (rows upar se, har ek daayein se) wahi jawab deta hai, aur `lower_bound` (sabse baayein copy) nahi deta.

Chalo Example 1 aur `x = 4` se check karte hain. Row 1 `1 2 4 4 9` hai; ye 4 wali pehli row hai, aur iska sabse daayein 4 slot 4 me hai. Chaal: 9 bada, baayein; 4, `1 4` par ruko. Same.

Ab lalchaane wale galat raaste.

Pehla hai **top-left corner se shuru karna**. Ye natural lagta hai: arrays index 0 se shuru hote hain. Par `a[0][0]` par dono kadam (daayein aur neeche) number ko bada ya barabar karte hain. Agar `a[0][0] < x`, to tum nahi bata sakte ki `x` kis taraf hai. Tab learner number chhota rehne tak daayein chalta hai, warna neeche jaata hai. Example 1 par `x = 4` ke saath ye 1, 2, phir slot 3 me 4 par jaata hai aur `1 3` print karta hai. **Lekin ye galat jawab hai!** Maangi gayi chaal `1 4` par rukti hai. Aur `1 5 9 / 2 6 9 / 3 7 9` jaise rack par `x = 3` ke saath top-left chaal daayein 5 par jaati hai, jo bada hai, phir beech wale column me neeche, aur bottom-left wale 3 par kabhi wapas nahi aati: jo number maujood hai uske liye `NOT FOUND`. Seekh: aisa corner chuno jahan 2 kadam **ulti** dishaon me jaayein. Top-right aur bottom-left dono chalte hain; top-left aur bottom-right nahi.

Doosra galat raasta hai **har row par binary search**. Ye kaafi tez hai, har request me `n · log m`, aur sahi row dhoondh leta hai. Par `lower_bound` sabse baayein copy lautaata hai, to Example 3 par 3 ke liye `1 4` ki jagah `1 2` print karta hai. Tum ise `upper_bound - 1` se theek kar sakte ho, par tab tum chaal ka jawab ek proof se copy kar rahe ho, niyam se nahi. Jab statement "chalo" kahe, to chalo.

Teesra galat raasta hai **har request par poora scan**. Ye sahi jawab deta hai aur chhote tests paas karta hai, phir 10^5 cells aur 8 · 10^4 requests wale tests par time out hota hai, jinke numbers rack ke neeche rehte hain.

> **Note:** Row-aur-column sorted grid ke liye 2 acche shuruaati corners wo hain jahan ek kadam value badhaata hai aur doosra ghataata hai: top-right (baayein chhota, neeche bada) aur bottom-left (upar chhota, daayein bada).

**C++: 0-based `r` aur `c` ke saath chaal.**

```cpp
int r = 0, c = m - 1;
long long v;
while (r < n && c >= 0) {
    v = a[(size_t)r * m + c];
    if (v == x) break;
    if (v > x) {
        c--;
    } else {
        r++;
    }
}
if (r < n && c >= 0) {
    out += to_string(r + 1) + " " + to_string(c + 1) + "\n";
} else {
    out += "NOT FOUND\n";
}
```

Grid `n · m` values ke 1 flat `vector` me rakha hai: cell `(r, c)` `r * m + c` par hai. Ye `n` ki jagah 1 allocation hai. Loop ki shart dono raaste check karti hai: `r < n` (neeche se bahar nahi) aur `c >= 0` (baayein se bahar nahi). Loop ke baad wahi test batata hai ki hum `x` par ruke ya bahar nikal gaye.

**Java: wahi chaal.**

```java
int r = 0, c = m - 1;
long v;
while (r < n && c >= 0) {
    v = a[r][c];
    if (v == x) break;
    if (v > x) {
        c--;
    } else {
        r++;
    }
}
if (r < n && c >= 0) {
    out.append(r + 1).append(' ').append(c + 1).append('\n');
} else {
    out.append("NOT FOUND\n");
}
```

Java me `long[][] a = new long[n][m]` yahan theek hai, kyunki `n · m ≤ 10^5`. Jawab 1 `StringBuilder` me jama karo aur ek baar print karo: `System.out.println` ki 10^5 calls dheemi hongi.

## Code likho

Agar chaal aur proof saaf hain, to code chhota hai. Pehle sanity checks:

- Kya hum `r = 0`, `c = m - 1`, top-right corner se shuru karte hain?
- Kya loop `while (r < n && c >= 0)` hai, taaki dono raaste cover hon?
- Kya tests ka kram sahi hai: pehle barabar, phir bada (`c--`), warna chhota (`r++`)?
- Loop ke baad kya hum flag par bharosa karne ki jagah "ab bhi andar" phir se test karte hain?
- Kya hum `r + 1` aur `c + 1` print karte hain, 1-based?
- Kya hum poora output banaakar ek baar print karte hain?

[[code-tabs]]

Saare 5 programs wahi chaal chalte hain. C++, C aur JavaScript rack ko 1 flat array me rakhte hain; Java 2D `long` array use karta hai. Python reference 1 chhoti cheez aur jodta hai: `x` se uske jawab tak ek dictionary `memo`. Jawab sirf `x` par nirbhar hai, to jab wahi number phir maanga jaata hai, Python phir se chalne ki jagah purana jawab copy kar leta hai. Ye sirf Python ke liye maayne rakhta hai, jo chaal ko C++ se lagbhag 50 guna dheere chalata hai. Hamare sabse bade tests numbers bahut dohraate hain, aur memo Python ko uski limit ke kaafi andar rakhta hai; seedhi Python chaal bhi paas hoti hai, kam gunjaaish ke saath.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur dekhte hain kaise har kadam ek row ya ek column hataata hai.

[[visual:staircase-dry-run]]

4 ke liye chaal 1 kadam baayein leti hai aur ruk jaati hai. 11 ke liye wo neeche, neeche, baayein, neeche, neeche jaati hai, aur neeche se nikal jaati hai. 11 ke liye 6 cells dekhe, aur 4 ke liye sirf 2, jabki rack me 20 hain.

**Time complexity:** rack padhne me O(n · m), phir har request me O(n + m), to kul O(n · m + q · (n + m)). 316 by 316 rack aur 10^5 requests ke liye ye zyada se zyada lagbhag 6 · 10^7 kadam hai, jabki poore scan ke 10^10.

**Space complexity:** rack ke liye O(n · m). Chaal khud 2 integers use karti hai.

Dilchasp observations:

- **Corner sab tay karta hai.** Top-right se 2 kadam value ko ulti dishaon me badalte hain, to 1 comparison kaafi hai.
- **Har kadam ek row ya ek column hataata hai.** `n + m` seema ka poora proof yahi hai.
- **Chaal ek khaas copy dhoondhti hai:** `x` wali pehli row ka sabse daayein `x`. Alag search alag copy dhoondhta hai.
- **Gayab number neeche ya baayein se nikalta hai,** kabhi upar ya daayein se nahi, kyunki chaal sirf neeche aur baayein jaati hai.
- **Kai queries budget badal deti hain.** Jo tareeka 1 query ke liye theek hai (poora scan), wo 10^5 ke liye bahut dheema ho sakta hai.

Humne kaise test kiya:

- Brute force (rows upar se, har ek daayein se) ne har chhota test check kiya.
- Barabar numbers ki lambi kataar wale racks `lower_bound` (sabse baayein copy) ko pakadte hain.
- Jo number sirf bottom-left corner me hai, wo top-left shuruaat ko pakadta hai, jo uske paas se nikal jaati hai.
- 1 row ya 1 column wale racks loop ke dono raaste alag-alag test karte hain.
- Sabse chhote se neeche aur sabse bade se upar ki requests baayein aur neeche wale raaste test karti hain.
- Even numbers ka rack aur odd requests chaal ko saare `n + m` kadam zigzag karwaate hain.
- 10^5 cells aur neeche ki rows se 8 · 10^4 requests wale racks poore scan se lagbhag 8 · 10^9 checks karwaate hain.

Aam galtiyan:

- Top-left (ya bottom-right) corner se shuru karna.
- Sirf `c >= 0` check karna aur `r < n` bhool jaana, to code aakhri row ke aage padhta hai.
- 0-based shelf aur slot print karna.
- Har row par `lower_bound` use karna aur sabse baayein copy print karna.
- Java me 10^5 alag calls se print karna, jo dheema hai.

Is chapter ke related problems: `count-negatives-sorted-grid` (wahi seedhi wala idea, par dhoondhne ki jagah ginna), `count-sorted-grid-at-most` (seedhi `x` tak ke cells ginti hai, phir value par binary search), aur `zero-rows-cols-marking` (ek aur grid problem jahan rows aur columns poori ikaai ki tarah sambhaale jaate hain).

Interview follow-ups:

- **Agar bottom-left se shuru karo?** Wo bhi chalta hai: upar chhota, daayein bada. Wo alag copy par rukta hai: `x` wali aakhri row ka sabse baayein `x`.
- **Kitne cells zyada se zyada `x` hain?** Wahi seedhi chalo, aur jab row `r` se neeche jao, ginti me `c + 1` jodo. Ye har sawaal me O(n + m) hai.
- **Agar rows sorted hon par columns nahi?** Tab seedhi toot jaati hai; har row par binary search karo, O(n log m).
- **Agar row by row padha poora grid sorted ho (har row pichhli row ke ant se upar shuru ho)?** Tab ye `n · m` values ki 1 sorted list hai, aur index `k` par 1 binary search (row `k / m`, column `k % m`) O(log(n · m)) leta hai.
- **Agar `q` bahut bada ho aur values chhoti?** Har value ka jawab ek baar pehle se nikaalo, rows par upar se 1 pass karke, aur har request O(1) me do.

**Revision card:** `r = 0, c = m - 1` se shuru; barabar → ruko; bada → `c--`; chhota → `r++`; rack se bahar → `NOT FOUND`. Zyada se zyada `n + m` kadam. Ye `x` wali pehli row ke sabse daayein `x` par rukti hai.

**Wahan khade ho jahan 1 comparison poori row ya poora column fenk de, aur sorted grid apna jawab `n + m` kadam me de deta hai.**

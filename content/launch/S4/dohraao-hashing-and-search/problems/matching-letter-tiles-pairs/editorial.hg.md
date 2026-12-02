## Samasya

**Ek inaam ka shabd `t` diya hai, team A ke `n` bachchon aur team B ke `m` bachchon ki tiles di hain. Un jodiyon (A ka ek bachcha, B ka ek bachcha) ko gino jinki tiles milkar theek `t` ki tiles hain.**

```
Input:
3 4
mela
em
la
e
al
la
mla
me

Output:
4
```

A bachche `em` ko theek 1 `a` aur 1 `l` aur chahiye: B bachche `al` aur `la` dono fit hote hain, to 2 jodiyan. A bachche `la` ko `e` aur `m` chahiye: sirf `me` fit hota hai, 1 jodi. A bachche `e` ko `a`, `l` aur `m` chahiye: sirf `mla` fit hota hai, 1 jodi. Kul `2 + 1 + 1 = 4`.

## Samasya samjho

Ye timed checkpoint ki problem hai, isliye statement nahi batata ki kaunsa tool lagana hai. Kisi bhi tool se pehle, "saath me jeetna" ka matlab ekdum saaf karte hain, kyunki is problem ka har galat solution isi ko dheela padhne se aata hai.

Jodi tab jeetti hai jab unki tiles ka **multiset** `t` ke multiset ke barabar ho. Is ek shabd se teen baatein nikalti hain:

- **Kram maayne nahi rakhta.** `em` aur `me` same tiles hain. `al` aur `la` bhi.
- **Counts maayne rakhte hain.** `t = naan` me 2 `a` aur 2 `n` hain. Tiles `nn` aur `nn` me sahi letters hain aur kul length bhi sahi, 4, par unme 4 `n` aur 0 `a` hain. Wo nahi jeetti.
- **Kuch bachna nahi chahiye, kuch kam nahi hona chahiye.** `em` ke saath `lla` me 1 `l` zyada hai. `e` ke saath `la` me `m` gaayab hai.

Ye raha Sample 1 ek table me. Har bachche ke liye likhte hain ki uske paas `t` ka har letter kitni baar hai.

| child | a | e | l | m |
|---|---|---|---|---|
| t = mela | 1 | 1 | 1 | 1 |
| A: em | 0 | 1 | 0 | 1 |
| A: la | 1 | 0 | 1 | 0 |
| A: e | 0 | 1 | 0 | 0 |
| B: al | 1 | 0 | 1 | 0 |
| B: la | 1 | 0 | 1 | 0 |
| B: mla | 1 | 0 | 1 | 1 |
| B: me | 0 | 1 | 0 | 1 |

Jodi tab jeetti hai jab uski 2 rows har column me jodkar `t` ki row dein. `em` + `al` deta hai `1 1 1 1`. `em` + `la` bhi. `em` + `me` deta hai `0 2 0 2`, jo `t` nahi hai.

> **Note:** Statement ko aise padho: "2 bachchon ke counts letter-by-letter jodkar `t` ke counts dete hain". Ek baar ye counts par equation ban gaya, to brute force aur fast solution dono isi se nikal aate hain.

Solution ki shakal, use jaanne se pehle:

```
read n, m, t and the n + m tile strings -> turn tiles into letter counts -> count the winning pairs -> print 1 number
```

### Questions about the input

- Kitne bachche? **Har team me `10^5` tak.** To `10^5 · 10^5 = 10^10` jodiyan ho sakti hain.
- Strings kitni lambi? **Shabd `10^5` letters tak; saari tile strings milkar zyada se zyada `5 · 10^5` letters.**
- Kaunse letters? **Sirf `a` se `z`.** To ek bachche ki tiles 26 counts se poori tarah describe hoti hain.
- Kya 2 bachchon ke paas same tiles ho sakti hain? **Haan.** Wo phir bhi 2 bachche hain, aur dono gine jaate hain.
- Kya kisi bachche ke paas aisa letter ho sakta hai jo `t` me nahi hai? **Haan.** Aisa bachcha kabhi nahi jeet sakta, kyunki koi cheez ek tile ko cancel nahi kar sakti.
- Kya kisi bachche ke paas poora shabd ho sakta hai? **Haan.** Tab partner ko 0 tiles chahiye, aur har bachche ke paas kam se kam 1 hai, isliye wo bachcha kabhi nahi jeetta.

**Kitne alag signatures ho sakte hain?** Har bachche ka zyada se zyada 1, to har team me zyada se zyada `10^5`, aur aksar bahut kam, kyunki kuch letters ke chhote words bahut dohraate hain. Har signature me zyada se zyada 26 letters aur 26 counts hain. To map chhota rehta hai, aur key banana input padhne ke muqable sasta hai. 26-letter alphabet hi key ko chhota rakhta hai: key ki length alphabet par nirbhar hai, word kitna lamba hai us par nahi.

### Questions about the output

- Kya print hota hai? **1 integer, jeetne wali jodiyon ki ginti.**
- Kya ye 0 ho sakti hai? **Haan.**
- Kitni badi ho sakti hai? `t = ab` ke saath, har A bachche ke paas `a` aur har B bachche ke paas `b` ho, to saari `10^10` jodiyan jeetti hain. `10^10` sabse bade `int`, `2,147,483,647`, se bahut upar hai. **Ginti ko 64 bits chahiye:** C++ me `long long`, Java me `long`.

## Hal tak pahuncho

Ye chapter hashing, sorting aur binary search ka revision hai, aur ye statement chhupata hai ki kaunsa tool chahiye. Pehle clues padhte hain.

- **"Tiles ka kram maayne nahi rakhta"** aur **"jitni baar wo aata hai"** → bachcha ek string nahi, letter counts ka ek thaila hai. Letters ke thaile jinhe "barabar" hona hai, unka ghar hai **signature**: har thaile ki 1 canonical key, har kram ke liye same.
- **"Kitni jodiyan print karo"**, har taraf `10^5` bachchon ke saath → jodiyon ko visit kiye bina ginna hai. Aisi jodiyan ginna jinke 2 hisse ek doosre ko poora karte hain, ye **complement** pattern hai: har left hisse ke liye poochho "right hissa kya hona chahiye?" aur use ek **count map** me dhoondho.
- **"Bachchon ki har jodi alag se ginti hai"** → har signature ka count rakho, set nahi.
- **"Har team me `10^5` tak"** → `10^10` jodiyan, 64-bit.

To plan hai "signature + complement + count map". Map ki jagah sorting bhi chal sakti hai, wo baad me dekhenge. Pehle kuch examples par idea haath se check karte hain.

**Example 1:** Sample 1, `t = mela`, A = `em la e`, B = `al la mla me` → `4`.

**Kyun ye example?** Har A bachche ka partner group alag hai: same signature wale 2 B bachche (`al` aur `la`), aur 2 B bachche apne group me akele. Isme ek jodi bhi hai jo paas lagti hai par fail hoti hai, `em` + `me`.

**Example 2:** Sample 2, `t = naan`, A = `nn na a`, B = `aa nn na nan` → `3`.

**Kyun ye example?** Shabd me letters dohraate hain. `nn` + `nn` me `t` jaise hi letters aur same length hai, par galat counts. Jo solution sirf "kaunse letters" aur "kul kitni tiles" check karta hai wo ise gin leta hai aur 4 print karta hai.

**Example 3:** Sample 3, `t = ab`, A = `a a b`, B = `b b a ab` → `5`.

**Kyun ye example?** Isme dono taraf barabar bachche hain: 2 A bachche `a` aur 2 B bachche `b` dete hain `2 · 2 = 4` jodiyan. Jo solution dohraayi strings hata deta hai wo 1 `a` aur 1 `b` dekhta hai aur 2 print karta hai. Aur B bachche `ab` ke paas poora shabd hai, isliye wo kabhi nahi judta.

**Example 4:** `t = ac`, A = `b`, B = `b` → `0`.

**Kyun ye example?** `b` + `b` me `ac` jaisi 2 tiles hain, aur letter codes ka jod bhi same aata hai: `98 + 98 = 196 = 97 + 99`. Sums se bana koi bhi "signature" yahan dhokha khaata hai. Asli signature ko har letter ka count rakhna hoga.

Chalo Example 1 haath se karte hain, pehle A bachche se.

- A bachcha 1, `em`. `t` me se `em` hatao to `a` aur `l` bachte hain. Kaunse B bachchon ke paas theek `a` aur `l` hain? `al` haan, `la` haan, `mla` nahi (ek extra `m`), `me` nahi. **2 jodiyan.**
- A bachcha 2, `la`. `t` me se `la` hatao to `e` aur `m` bachte hain. Sirf `me`. **1 jodi, kul 3.**
- A bachcha 3, `e`. `t` me se `e` hatao to `a`, `l`, `m` bachte hain. Sirf `mla`. **1 jodi, kul 4.**

Haath wale run se observations:

- **Ek fix A bachche ke liye partner poori tarah tay hai.** Uske paas letter-by-letter theek "`t` minus A bachcha" hona chahiye. Koi choice nahi hai.
- **To har A bachche ka jawab ek ginti hai:** kitne B bachchon ke paas wahi thaila hai. Agar B bachche apne thaile se group kiye hon, to ye ek lookup hai, search nahi.
- **Grouping ke liye aisi key chahiye jo kram ignore kare par counts rakhe.** `al` aur `la` 1 group me jaane chahiye; `nn` aur `na` nahi.
- **Koi A bachcha bekaar bhi ho sakta hai.** Agar uske paas aisa letter hai jo `t` me nahi, ya kisi letter ki `t` se zyada copies, to "`t` minus bachcha" me negative count aata hai. Uske partners ki ginti 0 hai.

**Pehle ek galat mod.** Key ka pehla idea hai "letters ka set plus length": `nn` banta hai `({n}, 2)`. `t = naan` ke liye A bachche `nn` ko chahiye "`naan` ke letters me se 2 tiles", aur learner un B bachchon ko dhoondhta hai jinke paas 2 tiles hain aur letters `{a, n}` me hain. Example 2 par ye A bachche `nn` ke liye `aa`, `nn` aur `na` teeno maan leta hai. **Par ye galat jawab deta hai!** Sirf `aa` fit hota hai. Key bhool gayi ki har letter kitni baar hai. **Seekh: "same tiles" ki key ko har letter ka count rakhna hoga. Sets counts phenk dete hain.**

**Doosra galat mod.** Agla idea ek sasta number hai: letter codes ka jod, plus length. Ye fast hai aur 1 `long long` me aata hai. Example 4 par ye kehta hai ki `b` + `b`, `ac` se match karta hai, kyunki dono me 2 tiles hain aur jod 196. **Par ye galat jawab deta hai!** Jawab 0 hai. Jod letters ko mila deta hai, aur letters ke alag thailon ka jod same ho sakta hai. **Seekh: signature exact hona chahiye, taaki 2 thailon ko same key tabhi mile jab wo same thaila hon. 26 counts khud key me likho.**

### Brute force

Seedha tareeka statement ke peeche chalta hai: har jodi try karo.

```
want = letter counts of t
answer = 0
for each A child a:
    for each B child b:
        if counts(a) + counts(b) == want for all 26 letters:
            answer += 1
print answer
```

Loops se pehle har bachche ke letters ek baar gin lo, taaki har jodi 26 additions aur comparisons ki pade. Ye saaf sahi hai: ye har jodi par "saath me jeetna" ki definition check karta hai, aur barabar bachchon ko alag ginta hai kyunki ye bachchon par loop karta hai, alag strings par nahi.

Ye kitna slow hai? `n = m = 10^5` ke saath `10^10` jodiyan hain, aur har jodi 26 steps ki: lagbhag `2.6 · 10^11` simple steps. `10^9` steps per second par bhi ye 1 second ki limit ke saamne minutes hain. Iska hamara C++ version bade tests par 10 seconds se zyada chalta hai. Chhote tests ke liye ye achha checker hai.

Barbaadi kahan hai? Ek fix A bachche ke liye partner thaila fix hai. Andar wala loop saare `m` B bachchon ko scan karta hai un bachchon ko dhoondhne ke liye jinke paas wo 1 thaila hai, aur ye scan har A bachche ke liye dobara karta hai, un A bachchon ke liye bhi jinhe same thaila chahiye.

### Optimal

Team B ko ek baar signature se group karo, aur har A bachcha bas ek sawaal pooche.

**Step 1: ek signature.** Tiles ke thaile ke liye har aane wala letter `a..z` kram me likho, uske baad uska count. `al` aur `la` dono bante hain `a1l1`. `nan` banta hai `a1n2`. `mla` banta hai `a1l1m1`. 2 thailon ko same signature theek tab milta hai jab unke counts same hon, kyunki signature bas 26 counts likhe hue hain (zero chhod kar). Iski length zyada se zyada 26 letters plus unke counts hai, to counts pata hone ke baad ise banane me O(26) lagta hai.

**Step 2: team B gino.** Ek hash map `group` banao, signature se us signature wale B bachchon ki ginti tak. Sample 1 ke liye: `group = {a1l1: 2, a1l1m1: 1, e1m1: 1}`.

**Step 3: har A bachcha ek baar poochhta hai.** 26 letters ke liye `need[ch] = count_t[ch] - count_a[ch]` nikalo. Agar koi `need[ch]` negative hai, to bachche ke paas aisi tile hai jo `t` use nahi kar sakta, aur uske 0 partners hain. Warna `need` ka signature banao aur jawab me `group[signature(need)]` jodo (na mile to 0).

Map ke saath Sample 1 chalate hain:

| A child | need | signature | group[signature] | answer |
|---|---|---|---|---|
| em | a, l | a1l1 | 2 | 2 |
| la | e, m | e1m1 | 1 | 3 |
| e | a, l, m | a1l1m1 | 1 | 4 |

Aur Sample 2, `t = naan` (`a2n2`). B map hai `{a2: 1, n2: 1, a1n1: 1, a1n2: 1}`.

- `nn`: need `a2n0`, signature `a2`. 1 mila.
- `na`: need `a1n1`, signature `a1n1`. 1 mila.
- `a`: need `a1n2`, signature `a1n2`. 1 mila.

Total 3. B bachcha `nn` map me `n2` ki tarah hai, par kisi A bachche ko `n2` nahi chahiye, isliye galat jodi `nn` + `nn` kabhi nahi gini jaati.

Aur Sample 3, `t = ab`. B map hai `{b1: 2, a1: 1, a1b1: 1}`. Dono `a` bachchon me se har ek ko `b1` chahiye aur 2 milte hain: 4 jodiyan. `b` bachche ko `a1` chahiye aur 1 milta hai. Total 5. `ab` wali entry kabhi nahi maangi jaati, kyunki use maangne wale bachche ke paas 0 tiles honi chahiye.

**Ye sahi kyun hai?** Jodi (a, b) theek tab jeetti hai jab har letter me `count_a + count_b = count_t` ho, jo wahi hai jo har letter me `count_b = count_t - count_a`. To ek fix `a` ke liye jeetne wale `b` theek wo B bachche hain jinke counts `need` ke barabar hain. Map B bachchon ko unke counts se ginta hai (exact signature ke zariye), isliye `group[signature(need)]` theek `a` ke jeetne wale partners ki ginti hai. Ise saare A bachchon par jodne se har jeetne wali jodi apni A taraf se ek baar gin li jaati hai. Agar koi `need[ch] < 0` hai, to kisi B bachche ka count negative nahi ho sakta, isliye 0 sahi hai.

**Guna karne wala variant.** Team A ke bachchon par loop ki jagah hum team A ko bhi group kar sakte hain: signature se A bachchon ki ginti ka doosra map banao, aur uski keys par loop karo. Ek key `s` jiske `x` A bachche hain aur jiske need ka signature `s'` `y` B bachchon ke paas hai, uski saari `x · y` jodiyan jeetti hain, to hum `x · y` jodte hain. Sample 3 par A map hai `{a1: 2, b1: 1}`: key `a1` ko `b1` chahiye, jo 2 B bachchon ke paas hai, to wo `2 · 2 = 4` jodta hai, aur `b1` jodta hai `1 · 1 = 1`. Result wahi 5 hai, aur jab bahut A bachche barabar hon to kaam kam ho jaata hai. Ek dhyaan ki baat: C++ aur Java me `x · y` 64 bits me nikalna hoga. `x` aur `y` dono `10^5` ho sakte hain, aur `int x * int y` `long` me store hone se pehle hi overflow ho jaata hai. C++ me `(long long) x * y` aur Java me `(long) x * y` likho.

**Haath wala run duplicates ke baare me kya kehta hai?** Kuch khaas nahi chahiye. Same tiles wale 2 A bachche dono map se poochhte hain, aur dono poora count jodte hain. Same tiles wale 2 B bachche ek hi map count badhate hain. To `x` barabar A bachche aur `y` milte B bachche `x · y` jodte hain, jaisa statement chahta hai.

**C++.**

```cpp
array<int, 26> tcount = countTiles(t);
unordered_map<string, long long> group;
for (const string& b : teamB) group[signatureOf(countTiles(b))]++;
long long ans = 0;
for (const string& a : teamA) {
    array<int, 26> acount = countTiles(a), need{};
    bool ok = true;
    for (int ch = 0; ch < 26; ch++) {
        need[ch] = tcount[ch] - acount[ch];
        if (need[ch] < 0) ok = false;
    }
    if (ok) {
        auto it = group.find(signatureOf(need));
        if (it != group.end()) ans += it->second;
    }
}
```

Lookup ke liye `group.find` use hua hai, `group[...]` nahi. `group[key]` se padhne par har missing key ke liye ek khaali entry insert ho jaati, jo ginti to sahi deti par map ko bekaar badhaati.

**Java.**

```java
int[] tcount = countTiles(t);
HashMap<String, Integer> group = new HashMap<>();
for (String b : teamB) group.merge(signatureOf(countTiles(b)), 1, Integer::sum);
long ans = 0;
for (String a : teamA) {
    int[] acount = countTiles(a), need = new int[26];
    boolean ok = true;
    for (int ch = 0; ch < 26; ch++) {
        need[ch] = tcount[ch] - acount[ch];
        if (need[ch] < 0) ok = false;
    }
    if (ok) ans += group.getOrDefault(signatureOf(need), 0);
}
```

Map ki values `Integer` hain, har ek zyada se zyada `10^5`, to fit hoti hain. Sirf total ko `long` chahiye. `ans += group.getOrDefault(...)` jodne se pehle `int` ko `long` me badha deta hai, to kuch wrap nahi hota.

**Ek aur tareeka, map ki jagah sorting.** Har B bachche ke 26 counts ek array ki tarah rakho, `m` arrays sort karo, aur har A bachche ke liye 2 binary searches se dekho kitne arrays `need` ke barabar hain: pehli position jiska array `≥ need` hai aur pehli position jiska array `> need` hai. Ginti dono ka antar hai. Har binary search closed template use karta hai:

```
lo = 0, hi = m - 1, first = m
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if B[mid] >= need: first = mid, hi = mid - 1
    else: lo = mid + 1
```

Isme sort ke liye O(m log m · 26) aur har A bachche ke liye O(log m · 26) lagta hai, map se thoda slow par bina kisi hashing ke. Hamara C solution theek yahi karta hai, kyunki C me built-in hash map nahi hai.

**Complexity boxes.** Brute force O(n · m · 26) hai. Map wala version har letter ek baar padhta hai, O(total letters), aur counts aur signatures ke liye har bachche par O(26) kaam karta hai, to O(total letters + 26 · (n + m)). Input padhne se behtar hum nahi kar sakte.

## Code likho

Agar equation `count_b = count_t - count_a` saaf hai, to code chhota hai. Pehle sanity checks:

- Kya signature har letter ka **count** rakhta hai, sirf ye nahi ki kaunse letters aate hain?
- Kya letters ek fix kram (`a` se `z`) me likhe hain, taaki `al` aur `la` same key dein?
- Kya map har signature ki **ginti** hai, taaki barabar B bachche jud jaayein?
- Kya negative `need` wala A bachcha skip hota hai (0 partners), aur kabhi lookup nahi hota?
- Kya jawab 64-bit integer hai?
- Kya missing key ko bina crash ke 0 maana jaata hai?

**Input size ke baare me.** Sabse bade tests me `2 · 10^5` tile strings aur lagbhag 650 KB input hai. C++ `ios::sync_with_stdio(false)` ke saath `cin.tie(nullptr)` use karta hai, aur Java `Scanner` ki jagah chhoti `In` class. Words padhna hi zyadatar kaam hai.

**Signature format ke baare me.** Key `a1l1` har count se pehle ek letter likhti hai, isliye use galat nahi padha ja sakta: bina letters ke counts `1 11` aur `11 1` dono `111` print hote. Har count ke aage letter rakhna, aur zero chhodna, key ko chhota aur exact banata hai. Ek aur exact key hai 26 counts commas se jode hue; wo lambi hai par utni hi sahi.

**Brute force se test karo.** Ek chhota script jo har team me 10 tak bachche aur 6 tak letters ka shabd wale random inputs banaye, dono programs chalaaye aur pehle antar par ruke, "letters ka set" wala bug aur deduplication wala bug kuch hi koshishon me pakad leta hai. Ye `int` overflow nahi pakdega, kyunki chhote inputs ki ginti chhoti hoti hai. Uske liye aisa test chahiye jisme dono taraf `10^5` bachche hon jo sab match karein, isliye hidden tests me aisa ek hai.

**Overflow kaisa dikhta hai.** Us test me jisme `10^5` A bachchon ke paas `a` aur `10^5` B bachchon ke paas `b` hai, jawab 10000000000 hai. `int` total wala Java solution iski jagah 1410065408 print karta hai: asli value minus `2 · 2^32`. Na kuch crash hota hai, na koi warning aati hai. Ginti tabhi galat hoti hai jab wo `2^31 - 1` paar kare, isliye chhote tests kabhi nahi dikhate; sawaal "jawab kitna bada ho sakta hai?" har counting problem ki checklist me hona chahiye.

[[code-tabs]]

Python, C++, Java aur JavaScript versions same 2 loops follow karte hain: B map banao, phir har A bachcha apni need dhoondhe. Python me chhote word ke alag letters par `b.count(ch)` counts paane ka fast tareeka hai. C version 26-count arrays sort karta hai aur map ki jagah har A bachche ke liye 2 closed binary searches use karta hai. JavaScript numbers ko 64-bit floats me rakhta hai, jo lagbhag `9 · 10^15` tak har poora number exact rakhte hain, to `10^10` jodiyan bina galti gini jaati hain.

## Jaancho aur seekho

Chalo code Sample 1 par chalaate hain. Hum dekhenge team B map bharti hai, aur phir har A bachcha map se ek baar poochhta hai.

[[visual:tile-pairs-dry-run]]

Map me `a1l1` do baar aata hai, phir `a1l1m1` aur `e1m1` ek-ek baar. A bachchon ko 2, 1 aur 1 partners milte hain, aur total 4 hai.

**Time complexity:** O(total letters + 26 · (n + m)), plus zyada se zyada 52 characters ki keys ki hashing. `2 · 10^5` bachchon aur `5 · 10^5` letters ke liye ye kuch million steps hain, brute force ke lagbhag `2.6 · 10^11` ke muqable.

**Space complexity:** O(m) map entries, har ek ki key zyada se zyada 52 characters (sorted-array version me O(m · 26)).

Dilchasp observations:

- **Jodi wali problem lookup wali problem ban gayi.** 1 taraf fix karne se doosri taraf poori tarah tay ho jaati hai. Ye wahi chaal hai jo "har value `x` ke liye `target - x` dhoondho", bas yahan "number" 26 counts ka ek thaila hai.
- **Key exact honi chahiye.** Sets counts kho dete hain, sums letters mila dete hain. Counts khud likhna safe signature hai.
- **Gino, dedupe mat karo.** Bachche log hain, strings nahi. Key se count wala map har bachche ko rakhta hai.
- **Bekaar bachchon ki koi keemat nahi.** Negative `need` lookup skip kar deta hai.
- **Asymmetry theek hai.** Humne team B ko map me rakha aur team A par loop kiya. Roles badalne par bhi same jawab aata hai.

Humne kaise test kiya:

- Brute force ne har chhota test check kiya, 2 se 6 letters par random words samet.
- Dohraaye letters wale words (`naan`, `abab`) sets se bani keys pakadte hain.
- Letter-sum jaal (`ac` ke saamne `b` + `b`, aur aisi jodiyon se bhare tests) sum signatures pakadte hain.
- Dono taraf bahut se barabar bachche deduplication pakadte hain.
- `10^5` A bachche `a` aur `10^5` B bachche `b` dete hain `10^10` jodiyan aur `int` counts pakadte hain.
- Har taraf `10^5` bachche saari jodiyan try karna pakadte hain.

Aam galtiyan:

- Letters ke set (aur shayad length) ko key banana.
- Letter codes ke jod ya guna ko key banana.
- Tile strings ko set me daalna aur barabar bachche kho dena.
- `int` me ginna.
- Us A bachche ka lookup karna jiski need me negative count hai. Python me ye bas galat key banata hai; doosre designs me ye kisi cheez se match bhi ho sakta hai.
- Signatures ki jagah strings ko seedha compare karna, taaki `al` aur `la` alag dikhein.

Is chapter ki related problems: `least-frequent-badge` (seedhi values par count map), `same-sweets-two-boxes` (same counts wali 2 lists, wahi "thaile compare karo" sawaal) aur `crate-pairs-divisible-loads` (aisi jodiyan jo ek doosre ko poora karti hain, is baar remainders se).

Interview follow-ups:

- **Agar 2 bachche ek hi team se aa sakein to?** Sabko 1 map me daalo. Signatures par `group[s] · group[need(s)]` gino, par signature ki khud se jodi (`c · (c - 1) / 2`) aur har jodi do baar ginne ka dhyaan rakho.
- **Agar jodi `t` ki zyada se zyada 1 tile bina use chhod sake to?** Har A bachche ke liye poori need dhoondho aur `t` ke bache har letter ke liye 1 letter hata kar wali need bhi: har bachche par zyada se zyada 27 lookups.
- **Agar alphabet poora Unicode ho to?** Key (character, count) jodiyon ki sorted list ban jaati hai, jiski length shabd ke alag characters ki ginti tak ho sakti hai.
- **Agar har sawaal ke liye `t` badle to?** Team B ka map rakho; tab har sawaal O(n · 26) lookups hai, bina map dobara banaye.
- **Kya string keys se bach sakte ho?** Haan: 26 counts ka 64 bits me polynomial hash, collisions ka dhyaan rakh kar, ya binary search ke saath sorted-array tareeka.

**Revision card:** signature = letters counts ke saath; team B ko signature se map karo; har A bachche ke liye need = count(t) - count(a); negatives skip; map count jodo; 64-bit total.

**Jab ek jodi ko milkar ek fix poora banana ho, 1 taraf fix karo, theek likho ki doosri taraf kya honi chahiye, aur use dhoondhne ki jagah map me gino.**

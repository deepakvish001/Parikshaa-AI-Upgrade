## Samasya

**Ek board `s` padhta hai. Tum kinhi bhi 2 tiles ko swap kar sakte ho, ya board par maujood 2 letters `x` aur `y` ko repaint kar sakte ho (har `x` `y` ban jaata hai aur har `y` `x`, ek saath). Kya board ko `t` padhne wala banaya ja sakta hai? `q` customers ko `YES` ya `NO` se jawab do.**

```
Input:
3
abbccc
caabbb
patang
tangam
aab
abb

Output:
YES
NO
YES
```

Board 1 me 1 `a`, 2 `b` aur 3 `c` hain. Target me 1 `c`, 2 `a` aur 3 `b` hain. `a` aur `c` ko repaint karo (ab 1 `c`, 2 `b`, 3 `a`), phir `a` aur `b` ko (1 `c`, 2 `a`, 3 `b`), aur tiles ko swap karke kram me lao. Board 2 me `p` hai aur target ko `m` chahiye; koi chaal kabhi naya letter nahi banati, to `NO`. Board 3: `a` aur `b` ko repaint karke `bba` banao, phir swap karke `abb`.

## Samasya samjho

Turant code par mat koodo. Pehle samjhte hain ki har chaal kya kar sakti hai aur kya nahi, ek-ek karke.

**Swap.** 2 tiles swap karna kram badalta hai aur kuch nahi. Kaafi swaps se tiles ko **kisi bhi kram me** laaya ja sakta hai: ye sorting jaisa hai, jise sirf swaps chahiye. To is chaal ke baad `s` ka kram bilkul maayne nahi rakhta. Bas **tiles ka thaila** maayne rakhta hai: har letter ki kitni tiles.

**Repaint.** `x` aur `y` lo, dono board par. Agar `x` ki 3 tiles thi aur `y` ki 5, to repaint ke baad `x` ki 5 aur `y` ki 3 hain. To repaint **2 letters ke counts ki adla-badli** karta hai. Ye kabhi count bada ya chhota nahi karta, aur kabhi letter banata ya hataata nahi: `x` aur `y` dono pehle board par hain, aur dono baad me bhi hain.

To 2 chaalein milkar ye kar sakti hain:

- tiles ko kisi bhi tarah reorder karna;
- pehle se maujood letters ke beech counts ko phenta karna.

Aur ye **kabhi nahi** kar sakti:

- board ki length badalna;
- aisa letter laana jo board par nahi, ya maujood letter hataana;
- counts ki list badalna, agar hum ignore karein ki kaunsa count kis letter ka hai.

Aakhri wali baat hi key idea hai, to ise ek example se kehte hain. `abbccc` ke counts `{a: 1, b: 2, c: 3}` hain. Letters bhool jao aur sirf numbers rakho, sorted: `1 2 3`. `abbccc` se pahunchne wale har board ke letters `a, b, c` par bhi counts `1 2 3` hi hain, kisi kram me.

### Input ke baare me sawaal

- Kitne customers? **10^4 tak,** saare `s` ki kul length zyada se zyada 2 · 10^5, aur `t` ki bhi.
- Kya `s` aur `t` ki length alag ho sakti hai? **Haan.** Tab jawab seedha `NO` hai, kyunki koi chaal length nahi badalti.
- Kaunse letters? **Sirf `a` se `z`,** to hamare kaam ke liye 26 counts ek word ko poora batate hain.

### Output ke baare me sawaal

- Kya print karna hai? **Har customer ka 1 shabd, `YES` ya `NO`.** Bilkul capitals me.
- Kya chaalein chahiye? **Nahi,** sirf ye ki chaalon ka koi kram maujood hai ya nahi.

> **Note:** "Kya A in chaalon se B ban sakta hai?" wali problem me wo cheez dhoondho jo chaalein **nahi** badal sakti. Aisi quantity ko **invariant** kehte hain. Agar A aur B kisi invariant me alag hain, to jawab nahi hai. Mushkil hissa phir ye dikhana hai ki mile hue invariants haan ke liye kaafi hain.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `aab` → `abb`: `YES`.

**Kyun ye example?** Ye sabse chhota case hai jahan repaint zaroori hai. Counts `{a: 2, b: 1}` aur `{a: 1, b: 2}` hain, to `abb` `aab` ka reorder nahi hai. Par `a` aur `b` repaint karne se `aab` ban jaata hai `bba`, jo `abb` ka reorder hai.

**Example 2:** `aab` → `ccd`: `NO`.

**Kyun ye example?** Numbers ki tarah counts same hain, `1 2`, par letters alag hain. `aab` me na `c` hai na `d`, aur repaint sirf board ke letters use kar sakta hai. To `c` kabhi nahi aata.

**Example 3:** `aabbbb` → `aaabbb`: `NO`.

**Kyun ye example?** Same length, same letters `a` aur `b`, par counts `2 4` banaam `3 3` hain. Repaint sirf 2 counts ki adla-badli karta hai, `4 2` deta hai, kabhi `3 3` nahi.

Ye 3 examples galat hone ke 3 tareeke hain, isiliye ye samples aur edge tests me hain.

Chalo Example 1 par index 0 se shuru karte hain aur chaalein haath se, dheere chalaate hain:

- Board `aab`. Us par letters: `a`, `b`.
- `a` aur `b` repaint: tile 0 `a` → `b`, tile 1 `a` → `b`, tile 2 `b` → `a`. Board `bba`.
- Tile 0 aur tile 2 swap: `abb`. Ho gaya.

Observations:

- **Swap kram ko bemaani bana deta hai.** Sirf tiles ka thaila maayne rakhta hai, to hum har word ke 26 counts ke saath kaam kar sakte hain.
- **Repaint letters ka set rakhta hai.** Agar koi letter ek board par hai aur doosre par nahi, to jawab `NO` hai.
- **Repaint counts ka multiset rakhta hai.** Agar sorted counts alag hain, to jawab `NO` hai.
- **Kya ye 2 checks `YES` ke liye kaafi hain?** Hum dikhayenge ki hain.

### Brute force

Seedha tareeka boards par khoj hai. `s` se shuru karo, har mumkin swap aur har mumkin repaint lagao, aur har naye board se aage chalo, yaad rakhte hue ki kaunse boards dekh liye. Agar `t` dikhe, `YES`; agar khoj khatam ho jaaye, `NO`.

```
seen = {s}; queue = [s]
while queue not empty:
    b = take from queue
    for every swap (i, j) and every repaint (x, y) of letters on b:
        w = b after that move
        if w == t: return YES
        if w not in seen: add w to seen and to queue
return NO
```

Ye saaf taur par sahi hai: ye har wo cheez aazmata hai jahan chaalein pahunch sakti hain.

Kitna slow hai? Length `n` ke word se pahunchne wale boards ki ginti uski tiles ko jamaane ke tareekon jitni badi ho sakti hai, jo `n!` ki tarah badhti hai. `n = 10` aur sab letters alag ke saath ye pehle hi 3,628,800 boards hain, har ek par aazmaane ke liye 45 swaps. `n = 2 · 10^5` ke liye ye namumkin hai. Hamara `brute.py` yahi khoj hai, aur hum use sirf 7 tiles tak ke words par chalaate hain.

> **Note:** "Kya A B ban sakta hai?" ke liye saari pahunchne wali states par khoj imaandaar pehla khayal hai, aur chhote inputs par ye chalaak niyam ka badhiya checker hai. Ise ek baar likhna aur random chhote cases par compare karna theek wahi S4 chapter wala stress testing hai.

### Optimal

Humein 2 invariants mile: letters ka set, aur sorted counts. Daava ye hai:

**`s` `t` ban sakta hai theek tab jab `s` aur `t` same letters use karein aur unke sorted counts same hon.**

Hum pehle se jaante hain ki agar koi bhi check fail ho, to jawab `NO` hai. Ab doosri taraf: maan lo dono checks pass hote hain. Tab `s` ke letters ko `t` ke letters se aise milaaya ja sakta hai ki mile hue letters ke counts barabar hon (dono ko count se sort karo aur kram se milaao). Ye milaan letters ka ek shuffle hai, aur letters ka koi bhi shuffle ek baar me 2 letters ke repaint se banaya ja sakta hai, jaise tiles ka koi bhi kram 2 tiles ke swaps se banta hai. Un repaints ke baad har letter ka count theek wahi hai jo `t` me hai. Phir swaps tiles ko `t` ke kram me rakhte hain. To jawab `YES` hai.

Sample board 1 ye dikhata hai: `abbccc` me `a: 1, b: 2, c: 3` hain, target `caabbb` me `c: 1, a: 2, b: 3`. Humein count 1 `c` par chahiye, 2 `a` par aur 3 `b` par. `a` aur `c` repaint: `a: 3, b: 2, c: 1`. `a` aur `b` repaint: `a: 2, b: 3, c: 1`. Ab counts mel khaate hain, aur swaps kaam poora karte hain.

Letters ka har shuffle repaints se kyun ban sakta hai? Sabse mushkil chhota case lo, 3 letters ka poora ghumaav: hum chahte hain ki `a` ka count `b` par jaaye, `b` ka count `c` par, aur `c` ka count `a` par. Maan lo counts `a: 1, b: 2, c: 4` hain, aur humein `a: 4, b: 1, c: 2` chahiye. `a` aur `b` repaint: `a: 2, b: 1, c: 4`. `a` aur `c` repaint: `a: 4, b: 1, c: 2`. 2 repaints me ho gaya. Aam taur par, `k` letters ke ghumaav ko `k - 1` repaints chahiye, aur koi bhi shuffle ghumaavon ka ek set hai. To kisi bhi board ke counts zyada se zyada 25 repaints me theek hote hain, aur phir zyada se zyada `n - 1` swaps kram theek karte hain.

Ye bhi dekho ki is tark me repaint ko kya **nahi** karna padta: use kabhi gayab letter nahi chahiye. Upar ka har repaint us waqt board par maujood 2 letters use karta hai. Isiliye pehla check, letters ka same set, zaroori hai. Agar `t` me aisa letter hota jo `s` me nahi, to tark ke milaan ko ek count aise letter ko bhejna padta jo board par hai hi nahi, aur koi repaint ye nahi kar sakta.

To poora hal 26 counts par 2 checks hai:

```
count the 26 letters of s into cs, and of t into ct
same_letters = for every letter: (cs > 0) == (ct > 0)
same_counts  = sorted nonzero cs == sorted nonzero ct
print YES if both, else NO
```

Length ka check muft hai: agar sorted counts barabar hain, to unke jod barabar hain, aur jod hi length hai.

Chalo sample 1 counts ke saath chalaate hain:

- `abbccc` / `caabbb`: sorted counts `1 2 3` aur `1 2 3`; dono me letters `{a, b, c}`. `YES`.
- `patang` / `tangam`: `patang` me `p 1, a 2, t 1, n 1, g 1`, sorted `1 1 1 1 2`. `tangam` me `t 1, a 2, n 1, g 1, m 1`, ye bhi `1 1 1 1 2`. Counts mel khaate hain, par `p` sirf `patang` me hai aur `m` sirf `tangam` me. `NO`.
- `aab` / `abb`: `2 1` → dono ke liye sorted `1 2`; dono ke letters `{a, b}`. `YES`.

Ab lalchaane wale galat mod.

Pehla hai "same sorted counts kaafi hai". Jab dikh jaata hai ki repaint counts ki adla-badli karta hai, to ye bahut natural andaaza hai. Sample board 2 par ye `YES` kehta hai. **Par ye galat jawab deta hai!** Repaint ko abhi board par dono letters chahiye. `patang` me `m` nahi hai, to koi repaint kabhi use nahi bana sakta. Seekh: chaal ki theek shart padho. "2 letters jo dono board par hain" hi letters ke set ko invariant banata hai.

Doosra galat mod hai "same letters aur same length kaafi hai". Lagta hai ki repaint "letters ke beech tiles hila" sakta hai. Nahi hila sakta: ye poore counts ki adla-badli karta hai. `aabbbb` aur `aaabbb` ye test pass karte hain, par 2 aur 4 kabhi 3 aur 3 nahi bante.

Teesra galat mod hai repaint bhoolkar anagram check karna, yaani har letter ka same count. Akele swap ke liye ye sahi hai, aur ye check bahut logon ne pehle likha hai, to haath phir se likh deta hai. `aab` / `abb` par ye `NO` kehta hai, par 1 repaint ise `YES` bana deta hai.

> **Note:** 3 galat jawab har ek 2 me se 1 invariant rakhte hain ya ek zyada sakht invariant use karte hain. Accha test set har ek ko todne wala kam se kam 1 case rakhta hai: same counts alag letters ke saath, same letters alag counts ke saath, aur same shape har count ke alag maalik ke saath.

**C++: har word ke 26 counts, 2 checks.**

```cpp
int cs[26] = {0}, ct[26] = {0};
for (char ch : s) cs[ch - 'a']++;
for (char ch : t) ct[ch - 'a']++;
bool same_letters = true;
for (int i = 0; i < 26; i++)
    if ((cs[i] > 0) != (ct[i] > 0)) same_letters = false;
vector<int> shape_s, shape_t;
for (int i = 0; i < 26; i++) {
    if (cs[i] > 0) shape_s.push_back(cs[i]);
    if (ct[i] > 0) shape_t.push_back(ct[i]);
}
sort(shape_s.begin(), shape_s.end());
sort(shape_t.begin(), shape_t.end());
bool same_counts = (shape_s == shape_t);
cout << ((same_letters && same_counts) ? "YES" : "NO") << "\n";
```

Arrays customers ke loop ke andar declare hain, to har customer zeros se shuru hota hai. `vector ==` element dar element compare karta hai.

**Java: wahi `int[]` aur `Arrays` ke saath.**

```java
int[] cs = new int[26], ct = new int[26];
for (int i = 0; i < s.length(); i++) cs[s.charAt(i) - 'a']++;
for (int i = 0; i < t.length(); i++) ct[t.charAt(i) - 'a']++;
boolean sameLetters = true;
for (int i = 0; i < 26; i++)
    if ((cs[i] > 0) != (ct[i] > 0)) sameLetters = false;
int[] shapeS = Arrays.copyOf(cs, 26), shapeT = Arrays.copyOf(ct, 26);
Arrays.sort(shapeS);
Arrays.sort(shapeT);
boolean sameCounts = Arrays.equals(shapeS, shapeT);
out.append((sameLetters && sameCounts) ? "YES" : "NO").append('\n');
```

Saare 26 counts, zeros samet, sort karna nonzero counts compare karne jaisa hi hai: dono words me 26 entries hain, to jab baaki mel khaate hain tab zeros ki ginti bhi mel khaati hai. Sort se pehle arrays copy karo, kyunki letters wale check ko bina sort kiye counts chahiye. 26 numbers par `Arrays.sort` me koi khatra nahi; stage list ki "anti-quicksort" wali chinta dushman ke chune lambe arrays ki hai.

## Code likho

Agar 2 invariants saaf hain, to code chhota hai. Pehle sanity checks:

- Kya har customer ke liye counts naye hain?
- Kya letter check 26 letters me se har ek ke liye "hai ya nahi" compare karta hai, counts khud nahi?
- Kya counts letter check ke **baad** sort hote hain, ya copies par?
- Kya length ka farak sambhla hai? (Sambhla hai, sorted counts ke zariye, par `mela` / `melaa` par check karo.)
- Kya output bilkul `YES` / `NO` hai?

[[code-tabs]]

Saare 5 programs har customer ke liye 26 counts ke 2 arrays banaate hain, letters ke set compare karte hain, phir sorted counts compare karte hain. Har customer ka kharcha dono words par 1 pass aur 26 numbers ka ek sort hai, to 10^4 customers tez hain. Java `In` reader se padhta hai aur 1 `StringBuilder` se print karta hai.

## Jaancho aur seekho

Chalo code ko sample 1 par chalaate hain aur har board ke 2 checks dekhte hain.

[[visual:board-dry-run]]

Pehla board dono checks pass karta hai. Doosre ke counts `1 1 1 1 2` mel khaate hain par letters alag hain. Teesra dono pass karta hai.

**Time complexity:** har customer par O(|s| + |t|), saath me 26 numbers ka sort. Saare customers par ye lagbhag 4 · 10^5 letter kadam aur 10^4 chhote sorts hain. Boards par khoj exponential hai.

**Space complexity:** har customer par O(26), words ke alawa.

Dilchasp observations:

- **Dekho ki chaalein kya bachaati hain.** Yahan: letters ka set aur sorted counts.
- **2 ke swaps koi bhi kram bana sakte hain,** chahe wo tiles swap karein ya letters ke naam.
- **Frequency table ek signature hai.** Same signature wale 2 words is problem ke liye same hain, kram kuch bhi ho.
- **Counts ka jod length hai,** to 1 check 2 shartein dhakta hai.
- **Har galat jawab sach ka sirf hissa rakhta hai,** aur tests har hissa todne ke liye bane hain.

Humne kaise test kiya:

- Brute force, har pahunchne wala board khojkar, har chhota test check karta hai.
- `t` me naye letter ke saath same counts wale tests "sirf counts" wala khayal todte hain.
- Same letters aur length par hile counts wale tests "sirf letters" wala khayal todte hain.
- Repaint maangne wale tests "sirf anagram" wala khayal todte hain.
- `t` 1 tile lamba hone wale tests length check karte hain.
- 10^4 chhote customers wali files check karti hain ki counts har baar reset hote hain.

Aam galtiyan:

- Sirf sorted counts compare karna (S4 hashing patterns chapter ka frequency-signature pattern, par aadha signature gayab).
- Sirf letters aur length compare karna.
- Anagram check karna aur repaint bhoolna.
- Letter check se pehle count arrays sort karna, jo mila deta hai ki kaunsa count kis letter ka hai.
- Customers ke beech global count array dobara use karna.

Is ladder ke related problems: `distinct-kite-counts` (26 letters ke counts se tay hone wali ek aur problem), `one-off-plate-codes` (har word ka signature, jode dhoondhne ke liye), aur `repeat-free-playlist-tail` (ek set jo "kya ye yahan hai?" poochhne ke liye).

Interview follow-ups:

- **Agar repaint aisa letter use kar sake jo board par nahi?** Tab koi bhi letter kisi bhi doosre me naam badal sakta hai, letters ka set invariant nahi rehta, aur sirf sorted counts mel khaane chahiye.
- **Agar repaint sirf `x` ko `y` me badle, dono taraf nahi?** Tab 2 letters 1 me mil sakte hain, letters ki ginti sirf ghat sakti hai, aur sawaal ban jaata hai ki kya `t` ke counts `s` ke counts ke groups milaakar ban sakte hain.
- **Agar sabse kam chaalein print karni hon?** Swaps ek permutation problem hain aur repaints letters ka milaan; ginti cycles par jod hai, ek accha mushkil exercise.
- **Agar alphabet poora Unicode ho?** 26 ke array ki jagah counts ke liye hash map use karo, aur key sets aur sorted value lists compare karo.

**Revision card:** swaps kram ko bemaani banaate hain; repaints counts ki adla-badli karte hain aur letters ka set rakhte hain; `YES` tabhi jab same letters aur same sorted counts; 26 counts, O(|s| + |t|).

**Jab paheli poochhe "kya A B ban sakta hai?", wo naam do jo chaalein kabhi nahi badal sakti; agar A aur B usme poore mel khaate hain aur chaalein baaki sab kar sakti hain, to jawab mil gaya.**
